import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Default build: absolute base + browser history routing (normal web server with SPA fallback).
// `vite build --mode static`: relative base + hash routing, so the build runs from any
// folder or sandboxed host without server rewrites (see .env.static).
// `vite build --mode preview`: only the GEOFORMA hero (preview.html), relative base, for hosted previews.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    // shadcn-style alias: '@/components/ui/...' resolves to src/components/ui/...
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  base: mode === 'static' || mode === 'preview' ? './' : '/',
  ...(mode === 'preview' && { publicDir: false, build: { outDir: 'dist-preview', rolldownOptions: { input: 'preview.html' } } }),
}))
