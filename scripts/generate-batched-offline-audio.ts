import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';
import { DICTIONARY_ENTRIES } from '../src/data/dictionary';
import { ARAMAIC_ALPHABET } from '../src/data/alphabet';
import { COURSE_LEVELS } from '../src/data/curriculum';
import { makeAudioLookupKey, hashAudioKey } from '../src/lib/audioKey';

const OUT_DIR = path.resolve(process.cwd(), 'public/audio/generated');
const RAW_DIR = '/tmp/arama_tts_batches';
const MANIFEST_PATH = path.resolve(process.cwd(), 'src/data/audio-manifest.json');

interface AudioJob {
  id: string;
  key: string;
  hash: string;
  spokenText: string;
  transliteration: string;
  ipa: string;
  dialect: string;
  outFile: string;
  publicUrl: string;
}

interface SilenceInterval {
  start: number;
  end: number;
  dur: number;
}

interface SpeechSegment {
  start: number;
  end: number;
}

function cleanSpokenText(raw: string): string {
  // Prefer primary form when separated by '/' or '·'
  let t = raw.split('/')[0].split('·')[0].trim();
  t = t.replace(/\([^)]*\)/g, '').replace(/[־\-]+$/g, '').trim();
  return t || raw.trim();
}

function collectJobs(): AudioJob[] {
  const seen = new Map<string, AudioJob>();

  const add = (
    id: string,
    pointed: string,
    unpointed: string,
    transliteration: string,
    ipa: string,
    dialect: string
  ) => {
    const rawSpoken = (pointed || unpointed || transliteration || '').trim();
    if (!rawSpoken) return;
    const key = makeAudioLookupKey(pointed, unpointed, transliteration, ipa, dialect);
    if (seen.has(key)) return;
    const hash = hashAudioKey(key);
    seen.set(key, {
      id,
      key,
      hash,
      spokenText: cleanSpokenText(rawSpoken),
      transliteration: transliteration.trim(),
      ipa: ipa.trim(),
      dialect: (dialect || 'Judaico Palestinense (séc. I)').trim(),
      outFile: path.join(OUT_DIR, `${hash}.mp3`),
      publicUrl: `/audio/generated/${hash}.mp3`,
    });
  };

  for (const l of ARAMAIC_ALPHABET) {
    add(`alpha-${l.id}`, l.exampleAramaicPointed, l.exampleAramaicUnpointed, l.exampleTranslit, l.audio.ipa, l.audio.dialect);
  }
  for (const lvl of COURSE_LEVELS) {
    for (const les of lvl.lessons) {
      les.examples.forEach((ex, i) => {
        add(`${les.id}-ex-${i}`, ex.aramaicPointed, ex.aramaicUnpointed, ex.transliteration, ex.audio.ipa, ex.audio.dialect);
      });
      for (const item of [...les.exercises, ...les.assessment]) {
        if (item.audio) {
          add(
            item.id,
            item.aramaicPromptPointed ?? '',
            item.aramaicPromptUnpointed ?? '',
            item.translitHint ?? '',
            item.audio.ipa,
            item.audio.dialect
          );
        }
      }
    }
  }
  for (const e of DICTIONARY_ENTRIES) {
    add(`dict-${e.id}`, e.aramaicPointed, e.aramaicUnpointed, e.transliteration, e.audio.ipa, e.audio.dialect);
  }

  return [...seen.values()];
}

function getDuration(wavPath: string): number {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', wavPath],
    { encoding: 'utf8' }
  ).trim();
  return parseFloat(out);
}

function detectSilences(wavPath: string, noiseDb: number, minDur: number): SilenceInterval[] {
  let stderr = '';
  try {
    execFileSync(
      'ffmpeg',
      ['-i', wavPath, '-af', `silencedetect=noise=${noiseDb}dB:d=${minDur}`, '-f', 'null', '-'],
      { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' }
    );
  } catch (err: unknown) {
    const e = err as { stderr?: string };
    stderr = e.stderr ?? '';
  }
  // ffmpeg prints silencedetect to stderr even on exit 0; capture via spawnSync instead
  return parseSilenceOutput(stderr);
}

import { spawnSync } from 'node:child_process';

function detectSilencesSafe(wavPath: string, noiseDb: number, minDur: number): SilenceInterval[] {
  const res = spawnSync(
    'ffmpeg',
    ['-i', wavPath, '-af', `silencedetect=noise=${noiseDb}dB:d=${minDur}`, '-f', 'null', '-'],
    { encoding: 'utf8' }
  );
  return parseSilenceOutput(res.stderr ?? '');
}

function parseSilenceOutput(text: string): SilenceInterval[] {
  const intervals: SilenceInterval[] = [];
  let start: number | null = null;
  for (const line of text.split('\n')) {
    const sm = line.match(/silence_start:\s*([0-9.]+)/);
    if (sm) {
      start = parseFloat(sm[1]);
      continue;
    }
    const em = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
    if (em && start !== null) {
      intervals.push({ start, end: parseFloat(em[1]), dur: parseFloat(em[2]) });
      start = null;
    }
  }
  return intervals;
}

function buildSegmentsFromSilences(duration: number, silences: SilenceInterval[]): SpeechSegment[] {
  const segs: SpeechSegment[] = [];
  let cursor = 0;

  for (const s of silences) {
    // Ignore leading/trailing silence at boundaries
    if (s.start <= 0.08) {
      cursor = s.end;
      continue;
    }
    if (s.end >= duration - 0.08) {
      if (s.start - cursor > 0.08) {
        segs.push({ start: cursor, end: s.start });
      }
      cursor = duration;
      continue;
    }
    if (s.start - cursor > 0.08) {
      segs.push({ start: cursor, end: s.start });
    }
    cursor = s.end;
  }

  if (duration - cursor > 0.08) {
    segs.push({ start: cursor, end: duration });
  }
  return segs;
}

/**
 * Finds the best silence threshold that yields EXACTLY `expectedCount` segments,
 * choosing the largest `minDur` so internal phrase pauses are never split.
 */
function findExactSegments(
  wavPath: string,
  expectedCount: number
): { segments: SpeechSegment[]; noiseDb: number; minDur: number } | null {
  const duration = getDuration(wavPath);
  const candidates: Array<{ noiseDb: number; minDur: number; segments: SpeechSegment[] }> = [];

  for (const minDur of [1.2, 1.05, 0.95, 0.85, 0.75, 0.65, 0.58, 0.5, 0.42]) {
    for (const noiseDb of [-36, -38, -40, -34, -32]) {
      const silences = detectSilencesSafe(wavPath, noiseDb, minDur);
      const segs = buildSegmentsFromSilences(duration, silences);
      if (segs.length === expectedCount) {
        return { segments: segs, noiseDb, minDur };
      }
      candidates.push({ noiseDb, minDur, segments: segs });
    }
  }

  // Log closest match for diagnostics
  candidates.sort(
    (a, b) => Math.abs(a.segments.length - expectedCount) - Math.abs(b.segments.length - expectedCount)
  );
  const best = candidates[0];
  console.warn(
    `[WARN] Expected ${expectedCount} segments, closest was ${best.segments.length} (noise=${best.noiseDb}dB, minDur=${best.minDur}s)`
  );
  return null;
}

function splitBatchToMp3(wavPath: string, batch: AudioJob[], segments: SpeechSegment[]): void {
  const duration = getDuration(wavPath);
  for (let i = 0; i < batch.length; i++) {
    const job = batch[i];
    const seg = segments[i];
    const padStart = Math.max(0, seg.start - 0.06);
    const padEnd = Math.min(duration, seg.end + 0.09);
    const segDur = Math.max(0.15, padEnd - padStart);
    const tmpFile = `${job.outFile}.tmp`;

    execFileSync('ffmpeg', [
      '-y',
      '-ss', padStart.toFixed(3),
      '-t', segDur.toFixed(3),
      '-i', wavPath,
      '-ac', '1',
      '-ar', '24000',
      '-codec:a', 'libmp3lame',
      '-b:a', '24k',
      '-f', 'mp3',
      '-loglevel', 'error',
      tmpFile,
    ]);
    fs.renameSync(tmpFile, job.outFile);
  }
}

function writeManifest(jobs: AudioJob[]): number {
  const manifest: Record<string, string> = {};
  let ready = 0;
  for (const job of jobs) {
    if (fs.existsSync(job.outFile) && fs.statSync(job.outFile).size > 200) {
      manifest[job.hash] = job.publicUrl;
      ready += 1;
    }
  }
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  return ready;
}

async function generateBatchWav(ai: GoogleGenAI, batch: AudioJob[], wavPath: string, batchName: string): Promise<void> {
  if (fs.existsSync(wavPath) && fs.statSync(wavPath).size > 1000) {
    console.log(`[CACHE] Using existing raw WAV for ${batchName}: ${wavPath}`);
    return;
  }

  const text = batch.map((j) => `${j.spokenText}.`).join('\n');
  const style =
    `Historical linguistics educator reading a list of ancient Jewish Palestinian Aramaic words and short phrases clearly and calmly. ` +
    `Read ONLY each Aramaic line once, in exact order, with a clear FULL 1.5-second silent pause between every single line. ` +
    `Articulate Semitic pharyngeal, uvular, emphatic, and glottal consonants cleanly. ` +
    `Do not number items, do not skip any line, do not read any commentary or punctuation names.`;

  console.log(`[API] Generating ${batchName} (${batch.length} items)...`);
  const r = await ai.interactions.create({
    model: 'gemini-3.8-flash-tts',
    input: [
      {
        type: 'text',
        text,
        annotations: [{ type: 'speech_metadata', style }],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: { speech_config: [{ voice: 'Charon' }] },
    store: false,
  });

  const data = r.output_audio?.data;
  if (!data) {
    throw new Error(`Empty audio returned for ${batchName}`);
  }
  const buf = Buffer.from(data, 'base64');
  fs.writeFileSync(wavPath, buf);
  console.log(`[OK] Saved ${batchName}: ${(buf.length / 1024).toFixed(0)} KB, duration=${getDuration(wavPath).toFixed(1)}s`);
}

function buildBatches(jobs: AudioJob[]): AudioJob[][] {
  // Batch 0: Alphabet + Lesson/Exercise items (first 49 unique items, already generated!)
  // Batches 1..7: Dictionary words split evenly (7 batches of ~85 words, ~800 chars each)
  const batches: AudioJob[][] = [];
  const lessonCount = Math.min(49, jobs.length);
  batches.push(jobs.slice(0, lessonCount));

  const rest = jobs.slice(lessonCount);
  const numDictBatches = 7;
  const chunkSize = Math.ceil(rest.length / numDictBatches);
  for (let i = 0; i < rest.length; i += chunkSize) {
    batches.push(rest.slice(i, i + chunkSize));
  }
  return batches;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(RAW_DIR, { recursive: true });

  const args = process.argv.slice(2);
  const onlyArg = args.find((a) => a.startsWith('--batch='));
  const onlyBatch = onlyArg ? Number(onlyArg.split('=')[1]) : null;
  const splitOnly = args.includes('--split-only');

  const jobs = collectJobs();
  const batches = buildBatches(jobs);
  console.log(`Total jobs: ${jobs.length} across ${batches.length} batches: [${batches.map((b) => b.length).join(', ')}]`);

  const ai = !splitOnly
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        apiVersion: 'v1beta',
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      })
    : null;

  for (let b = 0; b < batches.length; b++) {
    if (onlyBatch !== null && b !== onlyBatch) continue;
    const batch = batches[b];
    const wavPath = path.join(RAW_DIR, `batch_${b}.wav`);
    const batchName = `batch_${b}`;

    if (!splitOnly && ai) {
      await generateBatchWav(ai, batch, wavPath, batchName);
    }

    if (!fs.existsSync(wavPath)) {
      console.warn(`[SKIP] Missing ${wavPath}`);
      continue;
    }

    const found = findExactSegments(wavPath, batch.length);
    if (!found) {
      throw new Error(`Could not align exact segment count for ${batchName} (expected ${batch.length}). Raw WAV preserved at ${wavPath}`);
    }
    console.log(`[SPLIT] ${batchName}: exact ${found.segments.length} segments (noise=${found.noiseDb}dB, minDur=${found.minDur}s)`);
    splitBatchToMp3(wavPath, batch, found.segments);
    const ready = writeManifest(jobs);
    console.log(`[MANIFEST] Updated: ${ready}/${jobs.length} MP3 clips ready`);

    // Respect Free Tier 3 req/min if generating more batches
    if (!splitOnly && onlyBatch === null && b < batches.length - 1) {
      const nextWav = path.join(RAW_DIR, `batch_${b + 1}.wav`);
      if (!fs.existsSync(nextWav)) {
        console.log('Waiting 22s to respect rate limits...');
        await new Promise((r) => setTimeout(r, 22000));
      }
    }
  }
}

// Keep unused reference clean
void detectSilences;

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
