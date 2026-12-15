import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { devFavicon } from '@kolkrabbi/kol-framework/vite'

export default defineConfig(({ command }) => ({
  plugins: [devFavicon({ label: 'Ch' }), react(), tailwindcss()],
  base: '/',
  server: { port: 5219, host: true },
  build: { outDir: 'dist', emptyOutDir: true },
  publicDir: '../../public',
  resolve: { dedupe: ['react', 'react-dom'] },
  optimizeDeps: {
    include: ['@kolkrabbi/kol-component > embla-carousel-react'],
    exclude: ['@kolkrabbi/kol-icons', 'onnxruntime-web', '@duckdb/duckdb-wasm'],
  },
}))
