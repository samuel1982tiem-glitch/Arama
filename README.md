# ARAMA — Aramaico Antigo

> Aprenda a língua da época de Jesus.

**ARAMA** é um aplicativo educacional offline-first para falantes de português brasileiro aprenderem o aramaico histórico associado à Galileia e à Judeia do século I d.C. — indo do alfabeto em escrita quadrada até leitura, tradução e comparação dialetal.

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
- **Pronúncia por IA com cache local (requer internet na 1ª reprodução):**
  - Disponível no **dicionário**, nos **exemplos e exercícios das lições** e no **caderno do alfabeto**, com alternância de velocidade (`1.0×` / `0.7×`).
  - O áudio é gerado sob demanda por uma rota de servidor (`POST /api/pronounce`) usando **Gemini TTS** (`gemini-3.8-flash-lite-tts`), orientado pela escrita aramaica vocalizada, transliteração acadêmica, fonologia AFI e dialeto histórico — oferecendo pronúncia mais natural e precisa do que síntese local por formantes.
  - **Uso de internet e offline:** o conteúdo do curso, dicionário, gramática, exercícios e guias fonéticos escritos funcionam **100% offline**. **Apenas a primeira geração de cada pronúncia por IA exige conexão com a internet.** Depois de gerado, o áudio (WAV 24 kHz) é salvo automaticamente no dispositivo (IndexedDB) e pode ser reproduzido **offline** nas próximas vezes.
  - **Transparência histórica:** o áudio por IA é claramente identificado como reconstrução assistida por inteligência artificial, nunca apresentado como gravação histórica original. Quando houver gravações acadêmicas licenciadas empacotadas em `public/audio/`, elas têm prioridade automática sobre a geração por IA.
- **Sem contas, anúncios ou assinaturas:** progresso salvo localmente em IndexedDB (com fallback em `localStorage`) e backup/restauração em JSON.
- **Temas claro e escuro** e tour guiado opcional na primeira abertura.

## Stack técnica

- **Frontend:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (exportação estática em `dist/`)
- **Backend de pronúncia (web):** Express (`server.ts`) + `@google/genai` (Gemini TTS `gemini-3.8-flash-lite-tts` via `v1beta`) com cache em memória no servidor
- **Android:** Capacitor 7 (`capacitor.config.json`) para Android WebView
- **CI/CD:** GitHub Actions para geração automática do APK Debug (`Arama.apk`)

## Como executar localmente

Configure as variáveis de ambiente (consulte `.env.example`):
- `GEMINI_API_KEY` *(obrigatória apenas para o endpoint servidor `/api/pronounce` gerar pronúncias por IA)*
- `VITE_PRONOUNCE_API_URL` *(opcional; usada somente em builds estáticos/APK Android para apontar a pronúncia por IA a um servidor ARAMA hospedado)*

```bash
npm ci
npm run dev
```

O comando `npm run dev` inicia o servidor Express com middleware do Vite na porta `3000`, servindo tanto o aplicativo quanto a rota `/api/pronounce`.

Para validar tipos, build estático e iniciar em modo produção:

```bash
npm run lint
npm run build
npm start
```

## Build Android (APK)

O workflow em `.github/workflows/android-build.yml` compila o bundle estático, copia os ícones pré-gerados em `android-res/` (regeneráveis localmente com `bash scripts/generate-android-icons.sh`), sincroniza o Capacitor 7 e publica o artefato **`Arama`** contendo **`Arama.apk`**.

> **Nota sobre pronúncia por IA no APK Android:** como o APK empacota os arquivos estáticos de `dist/` diretamente no aparelho, todas as lições, dicionário (593 verbetes), gramática, teclado virtual e guias fonéticos escritos funcionam 100% offline. Para habilitar o botão **Ouvir (IA)** dentro do APK instalado, defina `VITE_PRONOUNCE_API_URL` no build apontando para uma instância hospedada do servidor `server.ts` e certifique-se de que o aparelho esteja conectado à internet na primeira reprodução de cada palavra.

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
