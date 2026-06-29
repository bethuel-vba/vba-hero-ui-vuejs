import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// Robust path resolver that works whether the config is loaded as ESM or CJS.
const r = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      // Point workspace packages directly to source — no build step needed in dev.
      'vba-heroui-vue': r('../../packages/vue/src/index.ts'),
      '@heroui-vue/core': r('../../packages/core/src/index.ts'),
      '@heroui-vue/styles': r('../../packages/styles/src/index.css'),
    },
    // CRITICAL: vba-heroui-vue is loaded from source (aliased) while its deps would
    // otherwise be optimized — that creates DUPLICATE module instances of reka-ui,
    // breaking its provide/inject context (overlays silently never open). Dedupe
    // forces a single instance of each shared dependency.
    dedupe: ['vue', 'reka-ui', '@vueuse/core', '@internationalized/date'],
  },
  optimizeDeps: {
    // Don't pre-bundle the source workspace packages…
    exclude: ['vba-heroui-vue', '@heroui-vue/core', '@heroui-vue/styles'],
    // …but DO pre-bundle their runtime deps as a single shared instance.
    include: ['reka-ui', '@vueuse/core', '@internationalized/date'],
  },
  server: {
    fs: {
      // Allow reading files from the monorepo root (we import from ../../packages/*).
      allow: ['../..'],
    },
  },
})
