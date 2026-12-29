import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { devFavicon } from '@kolkrabbi/kol-framework/vite'
import { propsFromSource } from './vite-props.js'

export default defineConfig({
  plugins: [devFavicon({ label: 'S' }), propsFromSource(), react(), tailwindcss()],
  publicDir: '../../public',
  resolve: { dedupe: ['react', 'react-dom', 'react-router-dom', '@kolkrabbi/kol-component', '@kolkrabbi/kol-framework', '@kolkrabbi/kol-icons', '@kolkrabbi/kol-shell'] },
  optimizeDeps: {
    include: ['@kolkrabbi/kol-component > react-syntax-highlighter', '@kolkrabbi/kol-component > embla-carousel-react'],
    // both build their maps with import.meta.glob, which prebundling ships empty
    exclude: ['@kolkrabbi/kol-icons', '@kolkrabbi/kol-identity', '@kolkrabbi/kol-styleguide'],
  },
  server: { port: 5171, host: true, watch: { ignored: ['**/_local/{retired,tmp,screenshots,trash}/**'] } },
})
