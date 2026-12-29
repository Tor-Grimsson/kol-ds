# @kolkrabbi/kol-framework

The KOL app shell: sidenav, layout, theme toggle, footer, and heroes, plus the brand color layer. Site chrome shared across KOL apps.

`SideNav` takes its nav data as props (`navTree` + `getActivePage`) so the navigation tree stays app-local.

## Install

```sh
npm i @kolkrabbi/kol-framework @kolkrabbi/kol-component @kolkrabbi/kol-theme
# react, react-dom, react-router-dom are peers
```

## Use

```css
@import "tailwindcss";
@import "@kolkrabbi/kol-theme";
@import "@kolkrabbi/kol-framework/kol-brand-color.css";
@import "@kolkrabbi/kol-framework/kol-framework.css" layer(components);
```

`layer(components)` is **required**, not optional. Unlayered rules outrank every
layered rule regardless of specificity, so a bare import promotes framework
chrome above the theme's type layer and the same package renders differently
per consumer.

```jsx
import { PageLayout } from '@kolkrabbi/kol-framework'
import { NAV_TREE } from './sidebars.config'

<PageLayout navTree={NAV_TREE} pageWash="var(--kol-fg-02)" />
```

Exports: `PageLayout` (alias `AppShell`), `SideNav`, `ThemeToggle`, `PageHero` (aliases `BrandHero`, `SubPageHero`), `PageSection`.

## Markdown

`MarkdownBody` draws a markdown text. Two props let it reach the app around it.

```jsx
import { MarkdownBody, headingId } from '@kolkrabbi/kol-framework'

const resolve = ({ name, heading, embed }) => (embed ? PICTURES[name] : PAGES[name] && `${PAGES[name]}${heading ? `#${headingId(heading)}` : ''}`)

<MarkdownBody source={text} resolve={resolve} blocks={{ scoreboard: Scoreboard }} />
```

| Prop | What |
|---|---|
| `resolve` | A name in, an address out, for `[[page#heading\|label]]` and `![[picture.png\|caption]]`. Without it both stay text |
| `blocks` | The components a fence opened with `block name` can draw. Each gets the fence's lines as `source` |

A name with no answer is drawn as marked text with `data-unresolved`. `unresolvedForms(source, { resolve, blocks })` in `src/markdownForms.js` lists them in node. Test: `pnpm --filter @kolkrabbi/kol-framework test`.

## The app's head

`headApp` in `@kolkrabbi/kol-framework/vite` writes the screen fit, the status bar in the page's colour, the touch icon and the manifest. The app's `index.html` types none of them.

```js
import { headApp } from '@kolkrabbi/kol-framework/vite'

plugins: [headApp({ name: 'Mirror', icon: '/touch-icons' })]
```

`icon` is a folder with `apple-touch-icon-dark.png`, `icon-192.png`, `icon-512.png` and `icon-512-maskable.png`. More options: `shortName`, `viewport`, `credentials`, `manifest`. The colour comes from the `@kolkrabbi/kol-theme` the app has installed.

## Tailwind v4 consumers

Tailwind skips `node_modules` when scanning, so add this next to the imports above, otherwise the shell's layout utilities never generate and the PageLayout grid collapses:

```css
@source "../node_modules/@kolkrabbi/kol-framework/src";
```
