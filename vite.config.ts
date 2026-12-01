import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Default build: absolute base + browser history routing (normal web server with SPA fallback).
// `vite build --mode static`: relative base + hash routing, so the build runs from any
// folder or sandboxed host without server rewrites (see .env.static).
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'static' ? './' : '/',
}))
