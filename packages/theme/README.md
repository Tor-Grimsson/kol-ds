# @kolkrabbi/kol-theme

Brand-neutral tokens + base CSS for the KOL (Kolkrabbi) design system. The cascade layer every other KOL package and consumer builds on: design tokens, color/opacity scales, typography, and the canonical `kol-*` component classes.

## Install

```sh
npm i @kolkrabbi/kol-theme
```

## Use

In a Vite + Tailwind v4 app, import the barrel after Tailwind:

```css
@import "tailwindcss";
@import "@kolkrabbi/kol-theme";            /* everything, domain packs included */
/* or the app tier only: workshop · foundry · dashboards · styleguide
 * are 23 % of the theme, and an app that renders none of them need not ship them:
 * @import "@kolkrabbi/kol-theme/core";
 * @import "@kolkrabbi/kol-theme/kol-components-dashboards.css" layer(components);  ← a pack you do render, after it */
```

Cascade order is load-bearing: `kol-theme` must come after Tailwind so its component classes and tokens resolve correctly. Individual files are also reachable (`@kolkrabbi/kol-theme/kol-color.css`, etc.) if you need finer control.

All KOL rule CSS lives in the `components` cascade layer, so your Tailwind utility classes always win over KOL chrome (`<Input className="hidden sm:block">` behaves as written). Your own unlayered CSS wins over everything KOL ships.

## Style, colours and mode

Three attributes on `<html>`, each on its own:

| Attribute | Decides | Values |
|---|---|---|
| `data-theme-variant` | type and shapes | `classic`, `kolbox`, `folio`; none is kolbox |
| `data-theme-colors` | colours | `classic`, `kolbox`, `folio` or your own; none follows `data-theme-variant` |
| `data-theme` | light or dark | `light`, `dark`; none follows the system |

**A colour set of your own** is one block, loaded after the theme. It gives these eleven roles, colours only:

```css
[data-theme-colors="mine"]:is(:root, [data-theme], .light, .dark) {
  --kol-surface-primary: #f7f3ea;   --kol-surface-on-primary: #1c1a16;
  --kol-surface-secondary: #efe9dc; --kol-surface-on-secondary: #1c1a16;
  --kol-surface-tertiary: #fbf8f1;
  --kol-surface-sunken: #e6dfcf;    --kol-surface-deep: #dcd3bf;
  --kol-surface-inverse: #1c1a16;   --kol-surface-on-inverse: #f7f3ea;
  --kol-accent-primary: #8a3b12;    --kol-accent-on-primary: #ffffff;
}
```

`--kol-fg-*`, `--kol-oq-*` and `--kol-ui-*` are worked out from them. The status and palette colours are Classic's until the set gives its own. For a set with light and dark, write the block once for `:is(:root, [data-theme="light"], .light)`, once for `:is([data-theme="dark"], .dark)`, and the dark one again for `:root[data-theme-colors="mine"]:not([data-theme])` under `prefers-color-scheme: dark`.

## The `@source` contract: required for every KOL package that ships JSX

Tailwind v4 **does not scan `node_modules`**, so layout utilities emitted inside KOL components never generate unless you point the scanner at each package's source. Without these lines components **silently degrade**, no error, no warning, just missing layout/motion (a frozen ThemeToggle roll, a collapsed AppShell grid). Paste one line per installed KOL package, next to the imports above:

```css
@source "../node_modules/@kolkrabbi/kol-component/src";
@source "../node_modules/@kolkrabbi/kol-framework/src";
```

(Adjust the relative path to your CSS file's location. Component-load-bearing *chrome* lives in this package's CSS and needs no `@source`: the contract covers the remaining per-render utilities.)

**Not `kol-sources.css`.** The manifest resolves its paths from the theme's own folder and reaches nothing in a pnpm workspace, no warning, no utilities. It works only in a standalone repo; the explicit lines above work everywhere.

## Fonts

The typography CSS references the brand fonts at absolute paths (`/fonts/tg-typefaces/TGRotVF.woff2` and `TGRotItalicVF.woff2`, the TG Malromur woff2, `/fonts/inter/…`). **The package does not ship the font files**: your app must serve them from `/fonts/` (e.g. drop them in your `public/` dir). The showcase in this repo does exactly that. Without them, type falls back to system fonts. The TG files come from the Glyphs export `~/dev/projects/kol-foundry/tg-typefaces/typefaces-exports/` (`web/` the woff2 to serve, `desktop/` the otf and ttf): copy `web/tg-rot/`, `web/tg-rot-mono/` and `web/tg-malromur/` to `public/fonts/tg-typefaces/`. **TG Rot Mono** (`TGRotMonoVF.woff2`, `TGRotMonoItalicVF.woff2`) is the mono (`--kol-font-family-mono`, `kol-typography-mono.css`), with JetBrains Mono as its fallback; there is no switch. The files, their creation dates and what to do when the export changes are in `docs/documentation/01-foundations/03-typography.md` § Font files. **Font modes** (`kol-typography-modes.css`, `data-font` on the root): `special-gothic` reads `/fonts/special-gothic/`, `malromur` reads `/fonts/tg-typefaces/TGMalromurRomanVF.woff2` and `TGMalromurItalicVF.woff2`; a face loads only when its mode is set. **Right Grotesk left in 0.250.0**: TG Rot is the display and heading face since 0.251.0 (Special Gothic is the `special-gothic` mode); until 2027-01-02 `kol-typography-right-grotesk.css` restores the old faces and token values for an app that imports it after the theme and serves `/fonts/right-grotesk/` itself. **Public Sans is not one of them** (0.195.0): only the document sheet (`.kol-sheet`, kol-framework's `MarkdownPage`) sets it, and an app that renders one loads it by Google Fonts link, `https://fonts.googleapis.com/css2?family=Public+Sans:ital,wght@0,100..900;1,100..900&display=swap`.

Pure CSS: no JS, no dependencies.
