import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// The kolbox sheet's build (2026-11-27): src/editor/kolbox/kolbox.css is a Tailwind source sheet that scans this
// package's src and the DS sources, none of which ship, so a host outside the repo cannot compile it. Built here into
// dist/kolbox.css, after the library build (emptyOutDir off), and exported as `@kolkrabbi/design-editor/kolbox.css`.
export default defineConfig({
  plugins: [tailwindcss()],
  publicDir: false,
  build: {
    emptyOutDir: false,
    lib: { entry: { 'kolbox-sheet': 'src/kolbox.lib.js' }, formats: ['es'], fileName: () => 'kolbox-sheet.js', cssFileName: 'kolbox' },
    cssCodeSplit: false,
  },
})
