// Vite build (2026-12-02), replacing vue-cli 5: its webpack toolchain carried
// most of this repo's 146 Dependabot alerts and has no more releases coming.
// Same shape as Movie Hat's config, without the installed-app parts.
//
// The code still reads process.env.VUE_APP_* (version, Firebase and TMDb web
// keys from .env), so those names are filled in at build time here rather
// than renamed across the app.
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VUE_APP_');
  const define = { 'process.env.BASE_URL': JSON.stringify('/') };
  for (const [key, value] of Object.entries(env)) define[`process.env.${key}`] = JSON.stringify(value);

  return {
    base: '/',
    define,
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    css: { preprocessorOptions: { scss: { quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'] } } },
    server: { port: 8080, host: true },
    build: { sourcemap: false, chunkSizeWarningLimit: 1500 },
    plugins: [vue()],
  };
});
