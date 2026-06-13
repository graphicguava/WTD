import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Builds the app UI as a single self-contained dist-figma/ui.html (all JS/CSS
// inlined) as required by Figma plugin iframes. Run with `--mode figma` so
// VITE_API_BASE_URL is loaded from .env.figma.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  resolve: {
    alias: {
      '@': path.resolve(dirname, './src'),
    },
  },
  publicDir: false,
  build: {
    outDir: 'dist-figma',
    // Never empty the dir: Figma reads main.js/ui.html from disk on every
    // plugin run, and wiping the folder mid-rebuild makes those runs fail
    // with ENOENT. All outputs have fixed names and overwrite in place.
    emptyOutDir: false,
    rollupOptions: {
      input: path.resolve(dirname, 'ui.html'),
    },
  },
})
