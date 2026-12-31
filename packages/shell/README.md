# @kolkrabbi/kol-shell

The KOL **application shell**: the fixed 48px NavRail, the AppClassic layout
root, and the page scaffolds an app is built from. Lifted 2026-08-14 from the
hand-copied twins in kol-monitor ("Monitor") and kol-mirror ("Hall of
Mirrors").

**App chrome, not site chrome.** kol-framework owns the site register (SideNav
with a two-level navTree, footer, heroes); this rail is deliberately flat
`{ icon, path, label }`. They are different components, not variants.

## Requirements

Same consumer contract as every KOL package, raw `.jsx` source, so:

- **Vite + Tailwind v4** consumer
- `@source "../node_modules/@kolkrabbi/kol-shell/src"` in your CSS (Tailwind
  skips `node_modules`; see the kol-theme README for the full `@source` contract)
- CSS cascade: `tailwindcss` → `@kolkrabbi/kol-theme` → brand color → framework
  CSS `layer(components)`, the shell's chrome (`kol-components-shell.css`)
  ships inside kol-theme ≥0.41.0
- Peers: `@kolkrabbi/kol-{theme,component,framework,icons}` + React

## Pieces

| Piece | What it is |
|---|---|
| `AppClassic` | The Classic app frame, `step`: `frame` (the rail, and the content offset by `--kol-shell-rail-width`; router-agnostic, children + `currentPath`/`onNavigate`), `pages` (with Home, Settings, the shortcuts and the search, each opt-in) or `studio` (the pages plus Library, Create, Use and the app's own pages, in that order, mono by default; each slot renames with `{ path, label, icon }`). `AppShell`, `AppHub` and `AppStudio` are its old names |
| `NavRail` / `useNavHidden` | The fixed rail: logomark top, items, spacer, ThemeToggle, bottom items. Full-bleed routes flip `useNavHidden` |
| `PageShell` / `PageBleed` | Page scaffold: `mode="scroll"` or `"fixed"`; gutter `--kol-shell-page-pad`, `PageBleed` breaks it |
| `PageHeader` | Title + mono subtitle as values (kills the tab-driven inline fork) |
| `ContentFilters` | The catalog organism: chips, expanding pill search, view/layout strips, render-prop |
| `TabStrip` | The flat text-tab idiom (view modes, settings tabs) |
| `GridCard` | A4 card + `list` row + monitor's `expanded` 2×2; preview fits via `.kol-shell-card-preview--*` |
| `ReaderPage` | A document as a reading page: a left rail slot, the reading column, On this page beside it. `top` is a bar over both. `aside` with no `toc` is a right rail the page's full height |
| `DocsSite` | A docs site whole, outside the Chassis: the top bar over the full width, the pages in the left rail under its filter, a front page of cards, and each page with its breadcrumb, On this page and Copy page |
| `DocsArticle` | An app's written page, whole: the rail of pages and chapters, the breadcrumb, the text, On this page. A row of `pages` with `pages` of its own is a folder. `actions` stands at the right of the top bar. Its text is `MarkdownBody variant="docs"` |
| `CatalogSearch` | The results of a search: tabs, filters, order, grid or list. `{...useSearch(model).results}` from kol-component, inside a `CatalogFrame` |
| `SettingsScaffold` / `SettingsSection` / `LabelRow` | The settings idiom: tabs feed the header; 160px label rows |
| `WalkthroughPanel` | Centred stepped intro card; steps/illustrations/actions are content |
| `ShortcutsOverlay` | Re-exported from kol-component. An app's keys open in `CommandOverlay mode="shortcuts"`, never this as a modal of its own |
| `useStyle` / `useColors` | The app's style (`data-theme-variant`) and its colours apart from it (`data-theme-colors`); `useStyle` also switches on the rule that a focus ring shows only once Tab is pressed |
| `useFrameKeys` / `useScreenMenus` | An app frame's ⌘K and `S`, and a screen's own rows in the main menu, through `FrameContext` |
| `useBrowserNav` | `{ back, forward }` for `BrowserTopBar nav`, each undefined with nowhere to go |
| `useAccount` | An open app's account: `chip` for `HomeRail`, `settings` for `HubSettingsRail`, `window` |
| `OutputFrame` | The output's picture in the stage's corner: moves by a drag, resizes from any edge or corner, `corner`, `storageKey`, `resize`, `aspect` and `handles` |
| `Logomark` | Fetch-and-inline SVG mark (currentColor-safe in dark mode) |

## Wiring (react-router example)

```jsx
import { AppClassic } from '@kolkrabbi/kol-shell'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Icon from './icons/Icon'   // your registry, via the iconComponent seam

const NAV = [
  { icon: 'nav-library', path: '/library', label: 'Library' },
]
const BOTTOM = [{ icon: 'nav-settings', path: '/settings', label: 'Settings' }]

export default function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <AppClassic
      items={NAV} bottomItems={BOTTOM}
      logomark={{ svgUrl: '/svg/favicon-01.svg', title: 'Monitor' }}
      currentPath={pathname} onNavigate={navigate}
      iconComponent={Icon}
    >
      <Outlet />
    </AppClassic>
  )
}
```

## Laws carried natively

- **Rail active state (user ruling 2026-08-12):** ink `--kol-oq-96` in every
  state; hover = the `--kol-oq-04` wash; active route = that wash **held on**,
  keyed off `aria-current="page"`. Never `selected`/`pressed`. Both source
  repos' overrides die on adoption.
- **Rail stacking:** `--kol-z-sticky`: above content, below overlay/modal
  (monitor's raw `z-70` rail sat above its own `z-50` overlays).
- **No auto-casing:** the source repos' `text-transform: uppercase` strips are
  dropped: author labels in the case they should render.
- **Grid geometry (documented default):** catalog grid = `repeat(6, 1fr)`
  gap 24, list = `repeat(4, 1fr)` gap 8.
- **Shortcuts single-source:** feed ONE array to both `CommandOverlay mode="shortcuts"` and
  the settings page's `LabelRow` map: the twice-maintained lists drifted in
  both source repos.

## Theme boot

Re-stamp the theme before first paint (both repos' `main.jsx`, the canonical
snippet, a helper would be four lines of ceremony):

```js
import { applyTheme, getInitialTheme } from '@kolkrabbi/kol-framework'
applyTheme(getInitialTheme())
```

## Stays per-app

Domain surfaces (rack, studio, detail pages), accent bindings, product names,
logomark files, nav arrays, walkthrough/shortcut/settings **content**,
touch-device gates.
