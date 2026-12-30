import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const at = (path) => fileURLToPath(new URL(path, import.meta.url))

// The extension's options page, built into extension/options/, where the extension's manifest.json points.
// Its addresses are relative and its fonts are bundled, so nothing loads from outside the extension.
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '/fonts': at('../../public/fonts') },
    dedupe: ['react', 'react-dom', '@kolkrabbi/kol-component', '@kolkrabbi/kol-framework', '@kolkrabbi/kol-icons', '@kolkrabbi/kol-shell', '@kolkrabbi/kol-terminal', '@kolkrabbi/kol-theme'],
  },
  build: { outDir: './extension/options', emptyOutDir: true, rolldownOptions: { input: at('./options.html') } },
})
