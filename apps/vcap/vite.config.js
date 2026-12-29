import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { devFavicon, headApp } from '@kolkrabbi/kol-framework/vite'
import { defineConfig } from 'vite'

// Every KOL package ships raw source, so none of them is prebundled.
const KOL = ['@kolkrabbi/kol-component', '@kolkrabbi/kol-framework', '@kolkrabbi/kol-icons', '@kolkrabbi/kol-shell', '@kolkrabbi/kol-theme']

export default defineConfig({
  plugins: [
    headApp({ name: 'vcap', icon: '/vcap', manifest: { description: 'skinless tab recording, driven from the devtools console.' } }),
    devFavicon({ label: 'V' }),
    react(),
    tailwindcss(),
  ],
  publicDir: '../../public',
  server: { host: true, port: 5198 },
  resolve: { dedupe: ['react', 'react-dom', ...KOL] },
  optimizeDeps: {
    exclude: KOL,
    include: ['@kolkrabbi/kol-component > react-syntax-highlighter', '@kolkrabbi/kol-component > embla-carousel-react', '@kolkrabbi/kol-framework > react-markdown'],
  },
})
