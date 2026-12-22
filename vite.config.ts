import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {extractAudioBundle, readAudioZipEntries} from './scripts/audio-bundle-utils.mjs';

const AUDIO_BUNDLE_ZIP = path.resolve(__dirname, 'audio-bundle/arama-audio.zip');
const AUDIO_URL_PREFIX = '/audio/generated/';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Serves /audio/generated/*.mp3 straight from audio-bundle/arama-audio.zip
      // during dev (no loose MP3s cluttering the repo) and extracts them into
      // dist/audio/generated/ on production builds.
      {
        name: 'offline-audio-bundle',
        configureServer(server) {
          let cache: Map<string, Buffer> | null = null;
          let cachedMtime = 0;

          server.middlewares.use((req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];
            if (!urlPath.startsWith(AUDIO_URL_PREFIX) || !urlPath.endsWith('.mp3')) {
              return next();
            }

            const fileName = path.basename(urlPath);
            if (!/^[a-zA-Z0-9._-]+\.mp3$/i.test(fileName)) {
              return next();
            }

            // Prefer loose file on disk if present (e.g. while regenerating audio)
            const looseFile = path.resolve(__dirname, 'public/audio/generated', fileName);
            if (fs.existsSync(looseFile)) {
              return next();
            }

            if (!fs.existsSync(AUDIO_BUNDLE_ZIP)) {
              return next();
            }

            try {
              const mtime = fs.statSync(AUDIO_BUNDLE_ZIP).mtimeMs;
              if (!cache || mtime !== cachedMtime) {
                cache = readAudioZipEntries(AUDIO_BUNDLE_ZIP);
                cachedMtime = mtime;
              }
            } catch {
              return next();
            }

            const data = cache.get(fileName);
            if (!data) {
              return next();
            }

            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Accept-Ranges', 'bytes');
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

            const rangeHeader = req.headers.range;
            if (rangeHeader) {
              const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
              if (match) {
                const start = match[1] ? parseInt(match[1], 10) : 0;
                const end = match[2] ? Math.min(parseInt(match[2], 10), data.length - 1) : data.length - 1;
                if (start <= end && start < data.length) {
                  res.statusCode = 206;
                  res.setHeader('Content-Range', `bytes ${start}-${end}/${data.length}`);
                  res.setHeader('Content-Length', String(end - start + 1));
                  res.end(data.subarray(start, end + 1));
                  return;
                }
              }
            }

            res.statusCode = 200;
            res.setHeader('Content-Length', String(data.length));
            res.end(data);
          });
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const outDir = path.resolve(distDir, 'audio/generated');
          if (fs.existsSync(distDir) && fs.existsSync(AUDIO_BUNDLE_ZIP)) {
            extractAudioBundle(AUDIO_BUNDLE_ZIP, outDir);
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
