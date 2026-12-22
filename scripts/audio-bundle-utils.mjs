import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const EOCD_SIGNATURE = 0x06054b50;
const CD_SIGNATURE = 0x02014b50;
const LOCAL_SIGNATURE = 0x04034b50;
const SAFE_MP3_NAME = /^[a-zA-Z0-9._-]+\.mp3$/i;

/**
 * Parses a standard PKZIP archive (store or deflate) using its Central Directory.
 * Only returns entries matching safe flat `.mp3` filenames to prevent path traversal.
 */
export function readAudioZipEntries(zipPath) {
  const buf = fs.readFileSync(zipPath);
  const minEocdOffset = Math.max(0, buf.length - 65557);
  let eocdOffset = -1;

  for (let i = buf.length - 22; i >= minEocdOffset; i--) {
    if (buf.readUInt32LE(i) === EOCD_SIGNATURE) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset === -1) {
    throw new Error(`Invalid ZIP archive (missing EOCD): ${zipPath}`);
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);

  const entries = new Map();
  let offset = cdOffset;

  for (let i = 0; i < totalEntries; i++) {
    if (offset + 46 > buf.length || buf.readUInt32LE(offset) !== CD_SIGNATURE) {
      throw new Error(`Invalid ZIP central directory entry at offset ${offset}`);
    }

    const method = buf.readUInt16LE(offset + 10);
    const compressedSize = buf.readUInt32LE(offset + 20);
    const nameLen = buf.readUInt16LE(offset + 28);
    const extraLen = buf.readUInt16LE(offset + 30);
    const commentLen = buf.readUInt16LE(offset + 32);
    const localOffset = buf.readUInt32LE(offset + 42);

    const fileName = buf.subarray(offset + 46, offset + 46 + nameLen).toString('utf8');
    offset += 46 + nameLen + extraLen + commentLen;

    if (fileName !== path.basename(fileName) || !SAFE_MP3_NAME.test(fileName)) {
      continue;
    }

    if (localOffset + 30 > buf.length || buf.readUInt32LE(localOffset) !== LOCAL_SIGNATURE) {
      throw new Error(`Invalid ZIP local header for ${fileName}`);
    }

    const localNameLen = buf.readUInt16LE(localOffset + 26);
    const localExtraLen = buf.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + localNameLen + localExtraLen;
    const rawData = buf.subarray(dataStart, dataStart + compressedSize);

    let data;
    if (method === 0) {
      data = Buffer.from(rawData);
    } else if (method === 8) {
      data = zlib.inflateRawSync(rawData);
    } else {
      throw new Error(`Unsupported ZIP compression method ${method} for ${fileName}`);
    }

    entries.set(fileName, data);
  }

  return entries;
}

/**
 * Extracts all flat `.mp3` clips from `zipPath` into `targetDir`.
 */
export function extractAudioBundle(zipPath, targetDir) {
  const entries = readAudioZipEntries(zipPath);
  fs.mkdirSync(targetDir, { recursive: true });
  for (const [fileName, data] of entries) {
    fs.writeFileSync(path.join(targetDir, fileName), data);
  }
  return entries.size;
}
