import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { devFavicon, headApp } from '@kolkrabbi/kol-framework/vite'

// An apps/* member: Docs by itself. Runs on `pnpm docs:dev` (`pnpm docs` is pnpm's own command); never deployed.
// Rules: docs/operations/07-apps-tier/01-tier-rules.md
export default defineConfig(({ command }) => ({
  plugins: [devFavicon({ label: 'Do' }), headApp({ name: 'Docs', icon: '/identity/apps' }), react(), tailwindcss()],
  server: { port: 5220, host: true },
  build: { outDir: 'dist', emptyOutDir: true },
  publicDir: command === 'build' ? false : '../../public',
  resolve: { dedupe: ['react', 'react-dom'] },
  optimizeDeps: {
    include: [
      '@kolkrabbi/kol-component > react-syntax-highlighter',
      '@kolkrabbi/kol-component > embla-carousel-react',
    ],
    exclude: ['@kolkrabbi/kol-icons'], // its map is an import.meta.glob, which prebundling empties
  },
}))
