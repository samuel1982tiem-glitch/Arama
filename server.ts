import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Audio TTS requires v1beta (SDK 3.0+ defaults to v1).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface CachedClip {
  audioBase64: string;
  mimeType: string;
}

const MAX_CACHE_ENTRIES = 600;
const clipCache = new Map<string, CachedClip>();

function setCache(key: string, value: CachedClip): void {
  if (clipCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = clipCache.keys().next().value;
    if (oldestKey !== undefined) {
      clipCache.delete(oldestKey);
    }
  }
  clipCache.set(key, value);
}

function sanitizeField(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

async function generateAramaicTtsWithRetry(
  spokenText: string,
  styleInstruction: string
): Promise<CachedClip> {
  const maxAttempts = 2;
  let lastError: unknown = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: spokenText,
            annotations: [
              {
                type: 'speech_metadata',
                style: styleInstruction,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              voice: 'Charon',
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        throw new Error('O modelo de voz não retornou dados de áudio.');
      }

      return {
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
      };
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient = /5\d\d|UNAVAILABLE|DEADLINE_EXCEEDED|fetch failed/i.test(msg);
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Falha ao gerar pronúncia.');
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Allow standalone Capacitor Android builds to reach a hosted backend
  app.use('/api/pronounce', (req: Request, res: Response, next) => {
    const origin = req.headers.origin;
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.post('/api/pronounce', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'Serviço de pronúncia por IA indisponível no momento (chave não configurada no servidor).',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const aramaicPointed = sanitizeField(body.aramaicPointed, 240);
    const aramaicUnpointed = sanitizeField(body.aramaicUnpointed, 240);
    const transliteration = sanitizeField(body.transliteration, 240);
    const ipa = sanitizeField(body.ipa, 240);
    const dialect = sanitizeField(body.dialect, 120) || 'Judaico Palestinense (séc. I)';

    const spokenText = aramaicPointed || aramaicUnpointed || transliteration;
    if (!spokenText) {
      res.status(400).json({ error: 'Nenhum texto em aramaico informado para pronúncia.' });
      return;
    }

    const cacheKey = JSON.stringify([spokenText, transliteration, ipa, dialect]);
    const cached = clipCache.get(cacheKey);
    if (cached) {
      res.json({
        audioBase64: cached.audioBase64,
        mimeType: cached.mimeType,
        cached: true,
        model: 'gemini-3.8-flash-lite-tts',
      });
      return;
    }

    const phoneticHints = [
      transliteration ? `scholarly transliteration "${transliteration}"` : '',
      ipa ? `target phonology ${ipa}` : '',
    ]
      .filter(Boolean)
      .join(', ');

    const styleInstruction =
      `Historical linguistics educator reading a single ancient ${dialect} Aramaic word or short phrase clearly, calmly, and naturally once. ` +
      (phoneticHints ? `Follow ${phoneticHints}. ` : '') +
      `Articulate Semitic pharyngeal, uvular, emphatic, and glottal consonants cleanly (ḥ as voiceless pharyngeal fricative, ʿ as voiced pharyngeal, q as uvular stop, r tapped/trilled, long vowels held clearly). ` +
      `Do not read any instructions or translation; speak only the Aramaic term.`;

    try {
      const clip = await generateAramaicTtsWithRetry(spokenText, styleInstruction);
      setCache(cacheKey, clip);
      res.json({
        audioBase64: clip.audioBase64,
        mimeType: clip.mimeType,
        cached: false,
        model: 'gemini-3.8-flash-lite-tts',
      });
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err);
      let status = 502;
      let userMessage = 'Não foi possível gerar a pronúncia por IA agora. Verifique sua conexão e tente novamente.';

      if (/API_KEY_INVALID|PERMISSION_DENIED|403/i.test(rawMsg)) {
        status = 502;
        userMessage = 'Falha de autenticação no serviço de voz por IA.';
      } else if (/RESOURCE_EXHAUSTED|429/i.test(rawMsg)) {
        status = 429;
        userMessage = 'Limite temporário do serviço de voz atingido. Aguarde alguns segundos e tente novamente.';
      } else if (/NOT_FOUND|404/i.test(rawMsg)) {
        status = 502;
        userMessage = 'Modelo de voz por IA não encontrado no endpoint configurado.';
      }

      console.error('[api/pronounce]', rawMsg);
      res.status(status).json({ error: userMessage });
    }
  });

  if (!IS_PROD) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARAMA server listening on http://localhost:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
