import { StudentProgress, RevisionItem, AppPreferences } from '../data/types';

const DB_NAME = 'arama_offline_db';
const DB_VERSION = 1;
const STORE_NAME = 'student_state';
const STATE_KEY = 'progress_v1';
const LOCAL_FALLBACK_KEY = 'arama_progress_v1';

export const DEFAULT_PREFERENCES: AppPreferences = {
  theme: 'light',
  showVowels: true,
  showTransliteration: true,
};

export function createInitialProgress(): StudentProgress {
  return {
    version: 1,
    unlockedMaxLevel: 1,
    hasCompletedTour: false,
    completedLessons: {},
    revisionQueue: {},
    bookmarks: {
      dictionaryIds: [],
      grammarIds: [],
    },
    placementResult: null,
    lastActivityAt: Date.now(),
    preferences: { ...DEFAULT_PREFERENCES },
  };
}

function openDatabase(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      resolve(null);
      return;
    }
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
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

function sanitizeProgress(raw: unknown): StudentProgress {
  const base = createInitialProgress();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Partial<StudentProgress>;
  return {
    version: 1,
    unlockedMaxLevel:
      typeof obj.unlockedMaxLevel === 'number' && obj.unlockedMaxLevel >= 1 && obj.unlockedMaxLevel <= 6
        ? obj.unlockedMaxLevel
        : 1,
    hasCompletedTour: Boolean(obj.hasCompletedTour),
    completedLessons:
      obj.completedLessons && typeof obj.completedLessons === 'object' ? obj.completedLessons : {},
    revisionQueue:
      obj.revisionQueue && typeof obj.revisionQueue === 'object' ? obj.revisionQueue : {},
    bookmarks: {
      dictionaryIds: Array.isArray(obj.bookmarks?.dictionaryIds) ? obj.bookmarks.dictionaryIds : [],
      grammarIds: Array.isArray(obj.bookmarks?.grammarIds) ? obj.bookmarks.grammarIds : [],
    },
    placementResult: obj.placementResult ?? null,
    lastActivityAt: typeof obj.lastActivityAt === 'number' ? obj.lastActivityAt : Date.now(),
    preferences: {
      theme: obj.preferences?.theme === 'dark' ? 'dark' : 'light',
      showVowels: typeof obj.preferences?.showVowels === 'boolean' ? obj.preferences.showVowels : true,
      showTransliteration:
        typeof obj.preferences?.showTransliteration === 'boolean'
          ? obj.preferences.showTransliteration
          : true,
    },
  };
}

export async function loadProgress(): Promise<StudentProgress> {
  const db = await openDatabase();
  if (db) {
    try {
      const value = await new Promise<unknown>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(STATE_KEY);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
      if (value) {
        return sanitizeProgress(value);
      }
    } catch {
      // fall through to localStorage
    }
  }

  try {
    const raw = window.localStorage.getItem(LOCAL_FALLBACK_KEY);
    if (raw) {
      return sanitizeProgress(JSON.parse(raw));
    }
  } catch {
    // ignore storage errors
  }

  return createInitialProgress();
}

export async function saveProgress(progress: StudentProgress): Promise<void> {
  const payload: StudentProgress = {
    ...progress,
    lastActivityAt: Date.now(),
  };

  try {
    window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }

  const db = await openDatabase();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(payload, STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // localStorage already saved
    }
  }
}

export function exportProgressJson(progress: StudentProgress): string {
  return JSON.stringify(
    {
      app: 'ARAMA',
      exportedAt: new Date().toISOString(),
      data: progress,
    },
    null,
    2
  );
}

export function parseBackupJson(jsonText: string): StudentProgress | null {
  try {
    const parsed = JSON.parse(jsonText);
    if (parsed && parsed.app === 'ARAMA' && parsed.data) {
      return sanitizeProgress(parsed.data);
    }
    if (parsed && typeof parsed.unlockedMaxLevel === 'number') {
      return sanitizeProgress(parsed);
    }
    return null;
  } catch {
    return null;
  }
}

export function upsertRevisionItem(
  queue: Record<string, RevisionItem>,
  item: Omit<RevisionItem, 'wrongCount' | 'correctStreak' | 'dueAt'>,
  wasCorrect: boolean
): Record<string, RevisionItem> {
  const existing = queue[item.id];
  const now = Date.now();
  const next = { ...queue };

  if (wasCorrect) {
    if (!existing) {
      return queue;
    }
    const streak = existing.correctStreak + 1;
    const daysDelay = streak === 1 ? 1 : streak === 2 ? 3 : 7;
    next[item.id] = {
      ...existing,
      correctStreak: streak,
      dueAt: now + daysDelay * 24 * 60 * 60 * 1000,
    };
  } else {
    next[item.id] = {
      ...item,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      correctStreak: 0,
      dueAt: now, // available immediately for revision
    };
  }
  return next;
}

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\u0591-\u05C7]/g, '') // strip Aramaic/Hebrew vowel points
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip diacritics (accents, macrons, dots)
    .replace(/[ʾʿʼ'`´,.;:!?()]/g, '')
    .replace(/\s+/g, ' ');
}

export function isAnswerAccepted(userInput: string, acceptedList: string[]): boolean {
  const normalized = normalizeAnswer(userInput);
  if (!normalized) return false;
  return acceptedList.some((candidate) => normalizeAnswer(candidate) === normalized);
}

export function downloadTextFile(filename: string, content: string, mime = 'application/json'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
