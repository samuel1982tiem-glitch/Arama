# Guia de Expansão do Currículo e Fontes — ARAMA

Todos os dados educacionais estão separados do código de interface em `src/data/`:

- `src/data/alphabet.ts` — As 22 letras, formas finais, valores fonéticos e notas galileias.
- `src/data/dictionary.ts` — Verbetes offline com formas, exemplos, dialeto, atribuição de fonte e nível de atestação.
- `src/data/curriculum-levels-1-3.ts` — Níveis 1 a 3 (Alfabeto, Primeiras Palavras, Formando Frases).
- `src/data/curriculum-levels-4-6.ts` — Níveis 4 a 6 (Conversação, Leitura e Tradução, Prática Avançada).
- `src/data/grammar.ts` — Tópicos de gramática histórica e comparação entre dialetos.
- `src/data/translation.ts` — Exercícios de tradução offline com glosa palavra por palavra.
- `src/data/placement.ts` — Teste diagnóstico de nivelamento.

## Princípios de qualidade ao adicionar conteúdo

1. **Nunca invente palavras ou regras:** confirme cada lema no Comprehensive Aramaic Lexicon (`https://cal.huc.edu/`), em Michael Sokoloff (*Dictionary of Jewish Palestinian Aramaic*), Klaus Beyer (*Die aramäischen Texte vom Toten Meer*) ou gramáticas universitárias reconhecidas.
2. **Classifique o dialeto e a atestação:** preencha sempre `dialect`, `historicalPeriod`, `sourceAttribution` e `attestation` (`atestado_diretamente`, `atestado_em_evangelhos`, `atestado_em_qumran`, `jpa_tardio`, `aramaico_biblico` ou `reconstrucao_academica`).
3. **Respeite o formato duplo de escrita:** forneça sempre `aramaicPointed` (com vogais pedagógicas) e `aramaicUnpointed` (escrita consonantal histórica sem niqqud).
4. **Áudio offline transparente:** adicione arquivos `.mp3`/`.ogg`/`.wav` licenciados em `public/audio/` e preencha `bundledAudioUrl`, `speakerAttribution` e `license`. Enquanto não houver gravação confiável, mantenha `bundledAudioUrl: null`.

## Como adicionar um novo verbete ao dicionário

Abra `src/data/dictionary.ts` e adicione um objeto seguindo a interface `DictionaryEntry` definida em `src/data/types.ts`. A busca, os filtros por categoria, o filtro alfabético e o sistema de favoritos passarão a incluir o novo item automaticamente após o build.
