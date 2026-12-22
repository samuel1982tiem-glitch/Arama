export function makeAudioLookupKey(
  pointed: string,
  unpointed: string,
  transliteration: string,
  ipa: string,
  dialect: string
): string {
  const spoken = (pointed || unpointed || transliteration || '').trim();
  return JSON.stringify([spoken, transliteration.trim(), ipa.trim(), dialect.trim()]);
}

/**
 * Deterministic 64-bit-ish hex hash (two independent 32-bit FNV-1a lanes)
 * shared identically by Node generation scripts and the browser runtime.
 */
export function hashAudioKey(key: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < key.length; i++) {
    const c = key.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0').slice(0, 4);
}
