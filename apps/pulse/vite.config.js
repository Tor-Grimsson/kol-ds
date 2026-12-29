import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { headApp } from '@kolkrabbi/kol-framework/vite'
import { defineConfig } from 'vite'

// The root public/ holds the showcase's robots.txt and sitemap.xml; this site is one page and says its own.
const ownRobots = {
  name: 'own-robots',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n\nSitemap: https://pulse.kolkrabbi.io/sitemap.xml\n' })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://pulse.kolkrabbi.io/</loc></url>\n</urlset>\n' })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [headApp({ name: 'pulse', icon: '/pulse' }), react(), tailwindcss(), ownRobots],
  publicDir: '../../public',
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  // KOL ships raw source that updates often: never pre-bundle it
  optimizeDeps: { exclude: ['@kolkrabbi/kol-component', '@kolkrabbi/kol-icons', '@kolkrabbi/kol-theme', '@kolkrabbi/kol-terminal', '@kolkrabbi/kol-pulse', '@kolkrabbi/kol-shell'] },
  server: {
    // Listen on the LAN so a phone on the same wifi opens it
    host: true,
    port: 5199,
  },
})
