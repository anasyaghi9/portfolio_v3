import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` lets the build work on GitHub Pages / Netlify / any static host.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { proxy: { '/api': { target: 'http://127.0.0.1:8000', changeOrigin: true } } },
});
