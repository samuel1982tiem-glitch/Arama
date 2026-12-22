# ARAMA — Aramaico Antigo

> Aprenda a língua da época de Jesus.

**ARAMA** é um aplicativo educacional 100% offline para falantes de português brasileiro aprenderem o aramaico histórico associado à Galileia e à Judeia do século I d.C. — indo do alfabeto em escrita quadrada até leitura, tradução e comparação dialetal.

## Recursos

- **Curso em 6 níveis progressivos (18 lições):**
  1. O Alfabeto (escrita quadrada, direção RTL, 22 letras, 5 formas finais e caderno interativo de escrita guiada)
  2. Primeiras Palavras (saudações, família, gênero, números e cotidiano)
  3. Formando Frases (pronomes, estados absoluto/construto/enfático, posse e verbos básicos)
  4. Conversação (perguntas, negação com *lā* / *ʾīt* / *lēt*, necessidades e diálogos reconstruídos)
  5. Leitura e Tradução (expressões preservadas nos Evangelhos, análise palavra por palavra e comparação com Aramaico Bíblico e Siríaco)
  6. Prática Avançada (orações subordinadas, trecho bíblico comentado e exame final)
- **Teste de nivelamento** para quem já possui conhecimento prévio.
- **Dicionário offline ampliado (593 verbetes verificados):** pesquisável por português, transliteração ou aramaico (com e sem vogais), filtros por categoria e pelas 22 letras (`א`–`ת`), favoritos, formas documentadas, fonte e nível de atestação. A categoria **Números** segue ordem crescente completa (cardinais `1–14`, dezenas `20–90`, `100`, `1.000`, `10.000`, ordinais `1º–4º`, fração/par e pesos/medidas).
- **Teclado virtual aramaico (RTL):** integrado às telas de prática de tradução e exercícios de preenchimento para facilitar a digitação em dispositivos sem teclado hebraico/aramaico configurado.
- **Prática e tradução offline** com fila de revisão espaçada, tradução PT ↔ Aramaico, montagem de frases em RTL e notas de incerteza.
- **Gramática histórica** com alternância de sinais vocálicos pedagógicos (*niqqud*) e transliteração.
- **Pronúncia por IA empacotada 100% offline (640 áudios MP3, ~1,7 MB em arquivo único):**
  - Todas as palavras do **dicionário**, **alfabeto**, **exemplos das lições** e **exercícios fonéticos** já vêm com áudio MP3 pré-gerado por **Gemini 3.8 Flash TTS**, compactado em um único arquivo `audio-bundle/arama-audio.zip` e mapeado via `src/data/audio-manifest.json`.
  - No modo desenvolvimento, o Vite serve os clipes diretamente do `.zip` em memória; no build (`npm run build`) e no workflow do GitHub Actions, o pacote é extraído automaticamente para `dist/audio/generated/`.
  - Funciona **completamente offline** no navegador e dentro do **APK Android (`Arama.apk`)** — sem precisar de servidor externo nem conexão com a internet.
  - Controle de velocidade (`1.0×` / `0.7×`) para estudo detalhado.
  - **Transparência histórica:** os clipes são claramente identificados como reconstrução pré-gerada por inteligência artificial (orientada pela escrita vocalizada, transliteração acadêmica e dialeto), nunca como gravação histórica original. Gravações acadêmicas licenciadas futuras em `public/audio/` continuam tendo prioridade automática.
  - *Fallback opcional:* para futuros termos ainda não incluídos no pacote offline, o servidor web (`server.ts`, rota `POST /api/pronounce`) pode gerar áudio sob demanda via internet e salvá-lo em cache local (IndexedDB).
- **Sem contas, anúncios ou assinaturas:** progresso salvo localmente em IndexedDB (com fallback em `localStorage`) e backup/restauração em JSON.
- **Temas claro e escuro** e tour guiado opcional na primeira abertura.

## Stack técnica

- **Frontend:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (exportação estática em `dist/`)
- **Áudio offline empacotado:** 640 clipes MP3 mono 24 kHz / 24 kbps compactados em `audio-bundle/arama-audio.zip` (~1,7 MB, gerados via `scripts/generate-batched-offline-audio.ts`) e extraídos automaticamente em `dist/audio/generated/`
- **Backend opcional (web):** Express (`server.ts`) + `@google/genai` (rota `/api/pronounce` para termos futuros não empacotados)
- **Android:** Capacitor 7 (`capacitor.config.json`) para Android WebView
- **CI/CD:** GitHub Actions para geração automática do APK Debug (`Arama.apk`)

## Como executar localmente

```bash
npm ci
npm run dev
```

O comando `npm run dev` inicia o servidor Express com middleware do Vite na porta `3000`. As 640 pronúncias já vêm empacotadas e funcionam sem configurar nenhuma chave de API. (Configure `GEMINI_API_KEY` apenas se desejar gerar novos áudios sob demanda via `/api/pronounce` ou estender o pacote com `npx tsx scripts/generate-batched-offline-audio.ts`.)

Para validar tipos, build estático e iniciar em modo produção:

```bash
npm run lint
npm run build
npm start
```

## Build Android (APK)

O workflow em `.github/workflows/android-build.yml` compila o bundle estático, extrai automaticamente `audio-bundle/arama-audio.zip` (640 MP3s) para `dist/audio/generated/`, copia os ícones pré-gerados em `android-res/` (regeneráveis localmente com `bash scripts/generate-android-icons.sh`), sincroniza o Capacitor 7 e publica o artefato **`Arama`** contendo **`Arama.apk`**.

Como os áudios já estão incluídos no APK, **não é necessária internet nem servidor externo** para ouvir as pronúncias no celular.

Consulte os guias detalhados:
- [`docs/ANDROID_BUILD.md`](docs/ANDROID_BUILD.md) — Debug APK, assinatura de Release e instalação no celular.
- [`docs/CURRICULUM_AUTHORING.md`](docs/CURRICULUM_AUTHORING.md) — Como adicionar vocabulário verificado, lições e gravações licenciadas offline.
- [`public/audio/README.md`](public/audio/README.md) — Política de autenticidade e formato dos áudios offline.

## Referências acadêmicas principais

- [Comprehensive Aramaic Lexicon (CAL)](https://cal.huc.edu/)
- Michael Sokoloff, *A Dictionary of Jewish Palestinian Aramaic*
- Klaus Beyer, *Die aramäischen Texte vom Toten Meer*
- Transliterações aramaicas preservadas nos Evangelhos e cartas do século I

## Contato

Versão 1.0 · [samuel.tiem@proton.me](mailto:samuel.tiem@proton.me)

## Licença

Distribuído sob a licença **MIT**. Consulte o arquivo [`LICENSE`](LICENSE) para mais detalhes.
