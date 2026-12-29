import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { devFavicon, headApp } from '@kolkrabbi/kol-framework/vite'

// An apps/* member: kol-website media (apps/media) on apps/media-fixture (plan-2026-12-06-folio-in-kolbox W6.0).
// Runs on `pnpm media` only. Rules: docs/operations/07-apps-tier/01-tier-rules.md
export default defineConfig(({ command }) => ({
  plugins: [devFavicon({ label: 'Md' }), headApp({ name: 'KOL-R2B2', shortName: 'R2B2', icon: '/identity/apps' }), react(), tailwindcss()],
  base: '/',
  server: { port: 5218, host: true },
  build: { outDir: 'dist', emptyOutDir: true },
  publicDir: command === 'build' ? false : '../../public',
  resolve: { dedupe: ['react', 'react-dom'] },
  optimizeDeps: {
    include: [
      '@kolkrabbi/kol-component > react-syntax-highlighter',
      '@kolkrabbi/kol-component > embla-carousel-react',
    ],
    // kol-icons builds its map with import.meta.glob, prebundling it ships an EMPTY icon map
    exclude: ['@kolkrabbi/kol-icons', '@kolkrabbi/kol-identity'], // its set is an import.meta.glob, which pre-bundling empties (as metric's)
  },
}))
