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
- **Dicionário offline** pesquisável (por português, transliteração ou aramaico com/sem vogais), filtros por categoria e letra, favoritos, formas documentadas, fonte e nível de atestação.
- **Prática e tradução offline** com fila de revisão espaçada, tradução PT ↔ Aramaico, montagem de frases em RTL e notas de incerteza.
- **Gramática histórica** com alternância de sinais vocálicos pedagógicos (*niqqud*) e transliteração.
- **Transparência fonética e de áudio:** nenhuma voz moderna de hebraico, árabe ou siríaco é substituída como se fosse aramaico galileu do século I. Onde não há gravação licenciada empacotada em `public/audio/`, exibe-se guia fonético escrito (AFI, aproximação em português, dialeto, período e nível de confiança).
- **100% offline e local:** sem contas, sem anúncios, sem assinaturas e sem dependência de IA online. Progresso salvo em IndexedDB (com fallback em `localStorage`) e backup/restauração em JSON.
- **Temas claro e escuro** e tour guiado opcional na primeira abertura.

## Stack técnica

- React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (exportação estática em `dist/`)
- Capacitor 7 (`capacitor.config.json`) para Android WebView
- GitHub Actions para geração automática do APK Debug (`Arama.apk`)

## Como executar localmente

```bash
npm ci
npm run dev
```

Para validar o build estático e os tipos:

```bash
npm run lint
npm run build
```

## Build Android (APK)

O workflow em `.github/workflows/android-build.yml` compila o bundle estático, copia os ícones pré-gerados em `android-res/` (regeneráveis localmente com `bash scripts/generate-android-icons.sh`), sincroniza o Capacitor 7 e publica o artefato **`Arama`** contendo **`Arama.apk`**.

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
