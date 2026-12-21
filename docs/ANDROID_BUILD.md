# Build Android (APK) — ARAMA

Este projeto gera um pacote estático em `dist/` (via Vite + React + TypeScript), compatível com **Capacitor 7** para empacotamento Android WebView 100% offline.

> **Nota de arquitetura:** Neste ambiente, o projeto utiliza Vite + React 19 + TypeScript (exportação estática em `dist/`), evitando qualquer dependência de servidor em tempo de execução. O diretório `dist/` funciona de forma idêntica a um export estático no Capacitor.

## 1. Build automático via GitHub Actions (Debug APK)

O workflow já está configurado em `.github/workflows/android-build.yml`:

1. Envie o repositório para o GitHub (branch `main` ou `master`).
2. Abra a aba **Actions** no GitHub e execute **Build Android Debug APK (ARAMA)** (ou aguarde o disparo automático no push).
3. Ao final do job, baixe o artefato **`Arama`**.
4. Extraia o arquivo `Arama.apk`.

Todas as dependências (Node.js 22, Java 21, Capacitor 7 e Gradle) são baixadas durante a execução no runner do GitHub — nada precisa estar instalado no celular.

## 2. Build local (opcional)

Pré-requisitos: Node.js 22+, Java 21 (Temurin) e Android SDK instalado.

```bash
npm ci
npm run build
npm install --no-save @capacitor/core@7.6.11 @capacitor/cli@7.6.11 @capacitor/android@7.6.11
npx cap add android   # apenas na primeira vez
npx cap sync android
cd android
./gradlew assembleDebug
```

O APK será gerado em:
`android/app/build/outputs/apk/debug/app-debug.apk`

## 3. Build de Release APK assinado

1. Gere uma keystore de assinatura:
   ```bash
   keytool -genkey -v -keystore arama-release.keystore -alias arama -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Configure `signingConfigs.release` em `android/app/build.gradle` (use variáveis de ambiente para senhas — **nunca** comite senhas ou a keystore no repositório).
3. Gere o APK de produção:
   ```bash
   cd android && ./gradlew assembleRelease
   ```
   Ou um Android App Bundle para Google Play:
   ```bash
   cd android && ./gradlew bundleRelease
   ```

## 4. Instalação no telefone Android

1. Transfira o arquivo `app-debug.apk` para o celular.
2. Toque no arquivo para abrir o instalador do Android.
3. Caso solicitado, permita temporariamente **Instalar apps desconhecidos** para o gerenciador de arquivos ou navegador.
4. Após instalar, o ARAMA abre completamente offline — sem conta, sem login e sem internet.
