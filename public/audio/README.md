# Diretório de Áudios Acadêmicos Offline (`public/audio/`)

Este diretório foi reservado para gravações licenciadas e verificadas do aramaico histórico (ex.: `.mp3`, `.ogg` ou `.wav`) que serão empacotadas diretamente no APK Android para reprodução 100% offline.

## Política de Autenticidade

O ARAMA **não** inclui áudios sintéticos enganosos nem substitui vozes modernas de hebraico, árabe ou siríaco apresentando-as como aramaico galileu do século I.

Enquanto nenhuma gravação acadêmica com licença de redistribuição estiver disponível para um item, o campo `bundledAudioUrl` deve permanecer `null`, e a interface exibirá automaticamente o guia fonético escrito (AFI, aproximação em português, dialeto, período e nível de confiança).

## Como adicionar uma gravação verificada

1. Copie o arquivo de áudio permitido (ex.: `shlam.mp3`) para `public/audio/shlam.mp3`.
2. Atualize o campo `audio` do verbete ou exemplo correspondente em `src/data/`:
   - `bundledAudioUrl: '/audio/shlam.mp3'`
   - `speakerAttribution: 'Nome do pesquisador ou instituição'`
   - `license: 'CC BY 4.0 (ou autorização expressa)'`
3. Rode `npm run build` — o arquivo será copiado automaticamente para `dist/audio/` e empacotado pelo Capacitor no Android.
