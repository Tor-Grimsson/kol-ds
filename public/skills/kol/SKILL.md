---
name: kol
description: Build React screens with KOL, the Kolkrabbi design system — install its packages, use its exported parts, set its colour and type tokens, and draw it in the kolbox style. Use when an app imports @kolkrabbi/* packages, when asked to build UI "with KOL", or to set up KOL in a Vite and Tailwind app.
---

# KOL

KOL is a set of React parts published to npm as `@kolkrabbi/*`. The packages ship their source (JSX and CSS, no build), so the app compiles them. The site is the reference: every part has a page with its props and examples.

## 1. The parts

| Package | What is in it |
|---|---|
| `@kolkrabbi/kol-theme` | The CSS: tokens, type roles and the look of every part. No JavaScript. |
| `@kolkrabbi/kol-icons` | The icons. `IconLoader name="search"`; every part that takes `icon` takes the same names. |
| `@kolkrabbi/kol-component` | The parts: Button, Input, Field, Dropdown, Menu, TabsRow, Table, Tree, Rail, ModalDialog, Toast, MediaTileGallery and the rest. |
| `@kolkrabbi/kol-framework` | `useTheme`, `ThemeToggle` and the site chrome. |
| `@kolkrabbi/kol-shell` | The app shell: `AppClassic` (the rail that collapses to icons), `WindowSignIn`, `HubSettingsRail`, `SettingsAccount`. |

Rules for the parts:

- Use only what a package exports. The list is the package's `src/index.js` in `node_modules`; never import from a file path inside a package, and never copy a part into the app.
- A part's props are the `@param` lines in the comment above it. Read them before using it.
- Look for a part before writing one. A row of buttons is `ButtonGroup`, a label with a control is `Field` or `LabeledControl`, an edge surface is a `Rail`, a window is `ModalDialog`.
- Style with Tailwind utilities in `className` and the KOL tokens below. Do not write hex colours.

## 2. Install

```bash
pnpm add @kolkrabbi/kol-theme @kolkrabbi/kol-icons @kolkrabbi/kol-component
```

Add other packages by name the same way. The app must be Vite, Tailwind 4 and React 18 or 19.

`src/index.css`, in this order. One `@source` line per installed KOL package that has JSX (every package but `kol-theme`); without it Tailwind skips `node_modules` and the parts lose their layout.

```css
@import "tailwindcss";

@source "../node_modules/@kolkrabbi/kol-component/src";
@source "../node_modules/@kolkrabbi/kol-icons/src";

@import "@kolkrabbi/kol-theme";
```

When `kol-framework` is installed, import its sheet last: `@import "@kolkrabbi/kol-framework/kol-framework.css" layer(components);`

`vite.config.js` keeps one React: `resolve: { dedupe: ['react', 'react-dom'] }`.

Fonts are served by the app: the theme asks for them at `/fonts/...`.

## 3. Kolbox and dark mode

Set both on `<html>`:

```html
<html lang="en" data-theme-variant="kolbox" data-theme="dark">
```

- `data-theme-variant="kolbox"` is the style. Build for it.
- `data-theme` is `light` or `dark`; without it the page follows the system. `useTheme()` from `kol-framework` reads and sets it, and keeps the choice in `localStorage` under `kol-theme`.
- Anything built has to work in both modes. Use tokens, never fixed colours.

## 4. Tokens

Colours a consumer may set, all on `:root`:

| Token | What it colours |
|---|---|
| `--kol-surface-primary`, `--kol-surface-on-primary` | the page and the ink on it |
| `--kol-surface-secondary`, `--kol-surface-on-secondary` | menus, windows, cards |
| `--kol-surface-tertiary`, `--kol-surface-sunken`, `--kol-surface-deep` | grounds one, two and three steps from the page |
| `--kol-surface-inverse`, `--kol-surface-on-inverse` | the opposite of the page |
| `--kol-accent-primary`, `--kol-accent-on-primary` | the one accent and the ink on it |
| `--kol-ui-field`, `--kol-ui-field-hover`, `--kol-ui-field-strong` | control fills at rest, hovered, pressed or on |
| `--kol-ui-line`, `--kol-ui-line-strong` | dividing lines, and lines that must be seen |
| `--kol-ui-icon` | icons at rest |
| `--kol-ui-selected`, `--kol-ui-selected-ink` | the selected row (worked out from the accent) |
| `--kol-focus-ring` | the keyboard ring |
| `--ui-error`, `--ui-warning`, `--ui-success`, `--ui-info` | status |

Set your own after the theme import. Dark needs its own rule:

```css
:root[data-theme-variant="kolbox"] { --kol-accent-primary: oklch(0.55 0.12 160); }
:root[data-theme-variant="kolbox"][data-theme="dark"] { --kol-accent-primary: oklch(0.75 0.1 160); }
```

Ink: `text-emphasis`, `text-body` and `text-meta` for text; `bg-fg-04` to `bg-fg-96` and `border-fg-08` for washes and lines (the page's ink at that strength).

Sizes: controls take `size` `xs`, `sm`, `md`, `lg` (22, 24, 32, 40 high). A website uses `md`; a dense tool rail uses `sm`.

Corners: `rounded-[var(--kol-radius-4)]` on 24 and 28 high controls, `--kol-radius-8` on 32 and 40, `--kol-radius-12` on cards, menus and windows.

Type: a role class on the element, never a size by hand. Pages: `kol-doc-heading`, `kol-doc-section-title`, `kol-doc-lede`, `kol-doc-body`. Apps: `kol-ui-title`, `kol-ui-body`, `kol-ui-label`, `kol-ui-row`, `kol-ui-help`, `kol-ui-meta`. Fonts switch with `data-font` on `<html>`: `inter`, `special-gothic` or `malromur`; none is the default.

## 5. Words

- An edge surface is a Rail; a floating one is an Overlay.
- A look or a mode of a part is its `variant` prop.
- It is KOL, never "DS".
