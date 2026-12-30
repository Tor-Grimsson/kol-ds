import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { devFavicon, headApp } from '@kolkrabbi/kol-framework/vite'
import { defineConfig } from 'vite'

// Every KOL package ships raw source, so none of them is prebundled.
const KOL = ['@kolkrabbi/kol-component', '@kolkrabbi/kol-framework', '@kolkrabbi/kol-icons', '@kolkrabbi/kol-shell', '@kolkrabbi/kol-terminal', '@kolkrabbi/kol-theme']

// The root public/ holds the showcase's robots.txt and sitemap.xml; this site is one page and says its own.
const ownRobots = {
  name: 'own-robots',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n\nSitemap: https://vcap.kolkrabbi.io/sitemap.xml\n' })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://vcap.kolkrabbi.io/</loc></url>\n</urlset>\n' })
  },
}

export default defineConfig({
  plugins: [
    headApp({ name: 'vcap', icon: '/vcap', manifest: { description: 'skinless tab recording, driven from the devtools console.' } }),
    devFavicon({ label: 'V' }),
    react(),
    tailwindcss(),
    ownRobots,
  ],
  publicDir: '../../public',
  server: { host: true, port: 5198 },
  resolve: { dedupe: ['react', 'react-dom', ...KOL] },
  optimizeDeps: {
    exclude: KOL,
    include: ['@kolkrabbi/kol-component > react-syntax-highlighter', '@kolkrabbi/kol-component > embla-carousel-react', '@kolkrabbi/kol-framework > react-markdown'],
  },
})
