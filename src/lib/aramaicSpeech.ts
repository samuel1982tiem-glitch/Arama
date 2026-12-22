/**
 * AI-based Aramaic pronunciation client with persistent local cache.
 *
 * Calls the server-side Gemini TTS endpoint (`POST /api/pronounce`, powered by
 * `gemini-3.8-flash-lite-tts`) to synthesize natural, historically informed
 * Aramaic audio (WAV 24kHz mono).
 *
 * - First playback of a word/phrase requires internet (and a reachable backend
 *   server; standalone Android APKs can configure `VITE_PRONOUNCE_API_URL`).
 * - Once generated, clips are cached in memory and IndexedDB so repeat
 *   playbacks work instantly and offline.
 * - Real network/API errors are propagated honestly without fake fallback audio.
 */

export interface AiPronunciationRequest {
  aramaicPointed?: string;
  aramaicUnpointed?: string;
  transliteration?: string;
  ipa: string;
  dialect: string;
}

export interface AiPlayOptions {
  slow?: boolean;
  onLoading?: () => void;
  onStart?: (fromCache: boolean) => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

interface CachedAudio {
  audioBase64: string;
  mimeType: string;
}

const DB_NAME = 'arama-ai-audio-v1';
const STORE_NAME = 'clips';
const MAX_MEM_CACHE = 250;

const memCache = new Map<string, CachedAudio>();
let activeAudioEl: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;
let activeController: AbortController | null = null;
let activeRunId = 0;

function getApiEndpoint(): string {
  const base = (import.meta.env.VITE_PRONOUNCE_API_URL as string | undefined) ?? '';
  const cleanBase = base.trim().replace(/\/+$/, '');
  return `${cleanBase}/api/pronounce`;
}

export function getPronunciationCacheKey(req: AiPronunciationRequest): string {
  const spoken = (req.aramaicPointed || req.aramaicUnpointed || req.transliteration || '').trim();
  return JSON.stringify([spoken, req.transliteration ?? '', req.ipa, req.dialect]);
}

function setMemCache(key: string, clip: CachedAudio): void {
  if (memCache.size >= MAX_MEM_CACHE) {
    const oldest = memCache.keys().next().value;
    if (oldest !== undefined) memCache.delete(oldest);
  }
  memCache.set(key, clip);
}

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readIdbCache(key: string): Promise<CachedAudio | null> {
  const db = await openAudioDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => {
        const val = req.result as CachedAudio | undefined;
        resolve(val && val.audioBase64 ? val : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeIdbCache(key: string, clip: CachedAudio): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(clip, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function isAiClipCached(req: AiPronunciationRequest): Promise<boolean> {
  const key = getPronunciationCacheKey(req);
  if (memCache.has(key)) return true;
  const hit = await readIdbCache(key);
  if (hit) {
    setMemCache(key, hit);
    return true;
  }
  return false;
}

function base64ToObjectUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

export function stopAllAramaicAudio(): void {
  activeRunId += 1;
  if (activeController) {
    activeController.abort();
    activeController = null;
  }
  if (activeAudioEl) {
    activeAudioEl.onended = null;
    activeAudioEl.onerror = null;
    activeAudioEl.pause();
    activeAudioEl = null;
  }
  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
}

export async function playAiPronunciation(
  req: AiPronunciationRequest,
  options: AiPlayOptions = {}
): Promise<boolean> {
  stopAllAramaicAudio();
  const runId = activeRunId;
  const key = getPronunciationCacheKey(req);

  try {
    let clip: CachedAudio | null = memCache.get(key) ?? null;
    let fromCache = false;

    if (clip) {
      fromCache = true;
    } else {
      clip = await readIdbCache(key);
      if (clip) {
        setMemCache(key, clip);
        fromCache = true;
      }
    }

    if (runId !== activeRunId) return false;

    if (!clip) {
      options.onLoading?.();
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        options.onError?.(
          'Sem conexão com a internet. A primeira geração de pronúncia por IA requer internet; após ouvida uma vez, fica salva no dispositivo.'
        );
        return false;
      }

      const controller = new AbortController();
      activeController = controller;

      const response = await fetch(getApiEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          aramaicPointed: req.aramaicPointed ?? '',
          aramaicUnpointed: req.aramaicUnpointed ?? '',
          transliteration: req.transliteration ?? '',
          ipa: req.ipa,
          dialect: req.dialect,
        }),
      });

      if (activeController === controller) {
        activeController = null;
      }
      if (runId !== activeRunId) return false;

      if (!response.ok) {
        let serverError = '';
        try {
          const errJson = (await response.json()) as { error?: string };
          serverError = errJson.error ?? '';
        } catch {
          // non-JSON response (e.g., static hosting without /api/pronounce)
        }
        options.onError?.(
          serverError ||
            'Serviço de pronúncia por IA indisponível neste ambiente. Verifique sua conexão com a internet.'
        );
        return false;
      }

      const data = (await response.json()) as {
        audioBase64?: string;
        mimeType?: string;
      };

      if (!data.audioBase64) {
        options.onError?.('Resposta de áudio inválida recebida do servidor.');
        return false;
      }

      clip = {
        audioBase64: data.audioBase64,
        mimeType: data.mimeType || 'audio/wav',
      };
      setMemCache(key, clip);
      void writeIdbCache(key, clip);
    }

    if (runId !== activeRunId) return false;

    const url = base64ToObjectUrl(clip.audioBase64, clip.mimeType);
    const audioEl = new Audio(url);
    audioEl.playbackRate = options.slow ? 0.72 : 1.0;

    activeObjectUrl = url;
    activeAudioEl = audioEl;

    audioEl.onended = () => {
      if (activeAudioEl === audioEl) {
        activeAudioEl = null;
      }
      if (activeObjectUrl === url) {
        URL.revokeObjectURL(url);
        activeObjectUrl = null;
      }
      if (runId === activeRunId) {
        options.onEnd?.();
      }
    };

    audioEl.onerror = () => {
      if (activeAudioEl === audioEl) {
        activeAudioEl = null;
      }
      if (activeObjectUrl === url) {
        URL.revokeObjectURL(url);
        activeObjectUrl = null;
      }
      if (runId === activeRunId) {
        options.onError?.('Não foi possível reproduzir o áudio retornado.');
      }
    };

    await audioEl.play();
    if (runId === activeRunId) {
      options.onStart?.(fromCache);
    }
    return true;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return false;
    }
    if (runId === activeRunId) {
      options.onError?.(
        'Não foi possível conectar ao serviço de pronúncia por IA. Verifique sua internet e tente novamente.'
      );
    }
    return false;
  }
}
