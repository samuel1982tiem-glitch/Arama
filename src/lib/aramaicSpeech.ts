import audioManifest from '../data/audio-manifest.json';
import { hashAudioKey, makeAudioLookupKey } from './audioKey';

/**
 * Offline-only Aramaic pronunciation playback client.
 *
 * Plays pre-bundled local MP3 clips packed in `audio-bundle/arama-audio.zip`
 * (served from the zip in dev and extracted into `dist/audio/generated/` on
 * build), mapped via `src/data/audio-manifest.json`. Zero network or server
 * requests are made at runtime.
 */

export interface PronunciationRequest {
  aramaicPointed?: string;
  aramaicUnpointed?: string;
  transliteration?: string;
  ipa: string;
  dialect: string;
}

export interface PlayOptions {
  slow?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

const MANIFEST = audioManifest as Record<string, string>;

let activeAudioEl: HTMLAudioElement | null = null;
let activeRunId = 0;

export function getBundledAudioUrl(req: PronunciationRequest): string | null {
  const key = makeAudioLookupKey(
    req.aramaicPointed ?? '',
    req.aramaicUnpointed ?? '',
    req.transliteration ?? '',
    req.ipa,
    req.dialect
  );
  const hash = hashAudioKey(key);
  return MANIFEST[hash] ?? null;
}

export function stopAllAramaicAudio(): void {
  activeRunId += 1;
  if (activeAudioEl) {
    activeAudioEl.onended = null;
    activeAudioEl.onerror = null;
    activeAudioEl.pause();
    activeAudioEl = null;
  }
}

export function playOfflinePronunciation(
  target: string | PronunciationRequest,
  options: PlayOptions = {}
): Promise<boolean> {
  stopAllAramaicAudio();
  const runId = activeRunId;

  const url = typeof target === 'string' ? target : getBundledAudioUrl(target);
  if (!url) {
    options.onError?.('Áudio offline ainda não disponível para este item.');
    return Promise.resolve(false);
  }

  const audioEl = new Audio(url);
  audioEl.playbackRate = options.slow ? 0.72 : 1.0;
  activeAudioEl = audioEl;

  const cleanup = () => {
    if (activeAudioEl === audioEl) {
      activeAudioEl = null;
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
      options.onError?.('Não foi possível reproduzir este áudio local.');
    }
  };

  return audioEl.play().then(
    () => {
      if (runId === activeRunId) {
        options.onStart?.();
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
