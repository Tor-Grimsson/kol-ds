---
title: Install
description: Add the packages and import the theme
icon: play
---

## Install the packages

The theme, the icons and the components. Every other package installs the same way, by its own name.

```bash
pnpm add @kolkrabbi/kol-theme @kolkrabbi/kol-icons @kolkrabbi/kol-component
```

npm, yarn and bun take the same names.

## Import the CSS

The packages ship their source, so Tailwind has to read it. Add one `@source` line for each KOL package you install, then the theme, in this order.

```css
@import "tailwindcss";

@source "../node_modules/@kolkrabbi/kol-component/src";
@source "../node_modules/@kolkrabbi/kol-icons/src";

@import "@kolkrabbi/kol-theme";
```

## One React

Two copies of React break hooks. Tell Vite to use one.

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { dedupe: ['react', 'react-dom'] },
})
```

## Serve the fonts

> [!WARNING]
> The theme asks for its fonts at `/fonts/`. The packages do not carry the files, so put them in your public folder.

Then draw [[your-first-page|your first page]].
