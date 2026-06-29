import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'
import { cpSync } from 'node:fs'

/**
 * Copy the framework-agnostic CSS (from @heroui-vue/styles source) into the
 * published package so consumers can `import "vba-heroui-vue/styles"` without
 * any workspace dependency. Runs after the bundle is written.
 */
function copyStyles() {
  return {
    name: 'copy-heroui-styles',
    closeBundle() {
      const from = resolve(__dirname, '../styles/src')
      const to = resolve(__dirname, 'dist/styles')
      cpSync(from, to, { recursive: true })
    },
  }
}

export default defineConfig({
  plugins: [
    vue(),
    dts({
      rollupTypes: false,
      tsconfigPath: './tsconfig.json',
      entryRoot: 'src',
      include: ['src/**/*.ts', 'src/**/*.vue'],
      exclude: ['src/**/*.test.ts', 'test/**', 'vitest.config.ts'],
    }),
    copyStyles(),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'VbaHeroUIVue',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      // Bundled: @heroui-vue/core (tiny utils). External: peer/runtime deps.
      external: ['vue', 'reka-ui', '@vueuse/core', '@internationalized/date'],
      output: {
        globals: { vue: 'Vue' },
        assetFileNames: 'styles.css',
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})
