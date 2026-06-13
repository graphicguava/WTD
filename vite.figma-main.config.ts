import { defineConfig } from 'vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Builds the plugin main-thread script as a single classic (non-module)
// script — Figma's plugin sandbox does not support ES modules.
export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'dist-figma',
    emptyOutDir: false,
    target: 'es2017',
    minify: false,
    lib: {
      entry: path.resolve(dirname, 'figma/main.ts'),
      formats: ['iife'],
      name: 'plugin',
      fileName: () => 'main.js',
    },
  },
})
