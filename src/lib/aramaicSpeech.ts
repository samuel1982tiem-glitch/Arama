import audioManifest from '../data/audio-manifest.json';
import { hashAudioKey, makeAudioLookupKey } from './audioKey';

/**
 * Aramaic pronunciation playback client.
 *
 * Resolution order (offline-first):
 * 1. Pre-generated bundled MP3 clip packed in `audio-bundle/arama-audio.zip`
 *    (640 clips covering the entire alphabet, lessons, exercises, and 593
 *    dictionary entries — ~1.7 MB zipped, served in dev and extracted into
 *    `dist/audio/generated/` on build for 100% offline web and Android APK).
 * 2. Local memory + IndexedDB cache for any dynamic server-generated clips.
 * 3. Optional server-side Gemini TTS endpoint (`POST /api/pronounce`) only for
 *    future entries not yet bundled in `audio-manifest.json`.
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

const MANIFEST = audioManifest as Record<string, string>;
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
  return makeAudioLookupKey(
    req.aramaicPointed ?? '',
    req.aramaicUnpointed ?? '',
    req.transliteration ?? '',
    req.ipa,
    req.dialect
  );
}

export function getBundledAudioUrl(req: AiPronunciationRequest): string | null {
  const key = getPronunciationCacheKey(req);
  const hash = hashAudioKey(key);
  return MANIFEST[hash] ?? null;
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
  if (getBundledAudioUrl(req)) return true;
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

function attachAndPlay(
  audioEl: HTMLAudioElement,
  slow: boolean,
  runId: number,
  fromCache: boolean,
  objectUrl: string | null,
  options: AiPlayOptions
): Promise<boolean> {
  audioEl.playbackRate = slow ? 0.72 : 1.0;
  activeObjectUrl = objectUrl;
  activeAudioEl = audioEl;

  const cleanup = () => {
    if (activeAudioEl === audioEl) {
      activeAudioEl = null;
    }
    if (objectUrl && activeObjectUrl === objectUrl) {
      URL.revokeObjectURL(objectUrl);
      activeObjectUrl = null;
    }
  };

  audioEl.onended = () => {
    cleanup();
    if (runId === activeRunId) {
      options.onEnd?.();
    }
  };

  audioEl.onerror = () => {
    cleanup();
    if (runId === activeRunId) {
      options.onError?.('Não foi possível reproduzir este áudio.');
    }
  };

  return audioEl.play().then(
    () => {
      if (runId === activeRunId) {
        options.onStart?.(fromCache);
      }
      return true;
    },
    () => {
      cleanup();
      if (runId === activeRunId) {
        options.onError?.('Não foi possível iniciar a reprodução de áudio.');
      }
      return false;
    }
  );
}

export async function playAiPronunciation(
  req: AiPronunciationRequest,
  options: AiPlayOptions = {}
): Promise<boolean> {
  stopAllAramaicAudio();
  const runId = activeRunId;

  // 1. Check bundled offline MP3 first (instant, zero network, works inside APK!)
  const bundledUrl = getBundledAudioUrl(req);
  if (bundledUrl) {
    const audioEl = new Audio(bundledUrl);
    return attachAndPlay(audioEl, Boolean(options.slow), runId, true, null, options);
  }

  // 2. Fallback to dynamic cache + server endpoint only for unbundled future entries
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
        options.onError?.('Sem conexão com a internet para gerar este áudio ainda não incluído offline.');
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
          // non-JSON response
        }
        options.onError?.(
          serverError || 'Serviço de pronúncia por IA indisponível neste ambiente.'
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
    return attachAndPlay(audioEl, Boolean(options.slow), runId, fromCache, url, options);
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return false;
    }
    if (runId === activeRunId) {
      options.onError?.(
        'Não foi possível conectar ao serviço de pronúncia por IA.'
      );
    }
    return false;
  }
}
