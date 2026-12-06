# Link

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 125 across 78 files in 7 apps
- **Weighted inbound:** 247★ across 78 edges — 2×5★ · 9×4★ · 67×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-foundry, kol-fxr, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-foundry/tools/kol-typelab/_ref/prototypo/app/scripts/components/library/library-fontinuse.components.jsx` |
| 5 | 3 | `kol-website/apps/web/src/routes/NotFound.jsx` |
| 4 | 8 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNext.jsx` |
| 4 | 5 | `kol-website/apps/record/src/folio/FolioDocument.jsx` |
| 4 | 4 | `kol-branding/apps/studio/src/components/export/asset-exports.jsx` |
| 4 | 4 | `kol-website/apps/record/src/components/LibraryTOC.jsx` |
| 4 | 4 | `kol-website/apps/record/src/pages/Library.jsx` |
| 4 | 4 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |
| 4 | 3 | `kol-branding/apps/studio/src/components/export/brand-asset-exports.jsx` |
| 4 | 3 | `kol-website/apps/record/src/folio/FolioArticle.jsx` |
| 4 | 3 | `kol-website/apps/record/src/folio/FolioShelf.jsx` |
| 3 | 2 | `kol-branding/apps/studio/src/components/export/token-sources.jsx` |
| … | | _66 more_ |

## Import

```jsx
import { Link } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/manual/src/sections/Home.jsx`:

```jsx
<Link to={s.path} aria-label={`${s.n} ${s.title}`} tabIndex={i === front ? 0 : -1} className="relative block size-full outline-none">
              <Layer layer={ART[s.id][2]} />
```

From `kol-branding/apps/studio/src/components/accessibility/palette-vision-results.jsx`:

```jsx
<Link to="/colors" className="self-end text-xs text-muted-foreground underline-offset-4 hover:underline">
        Edit the palette in Color Studio
      </Link>
```

From `kol-chess/src/play/PlayLobby.jsx`:

```jsx
<Link to="/bot" className="text-fg-64 hover:text-fg-96 underline underline-offset-2">
          How the bot works
        </Link>
```

From `kol-foundry/tools/kol-kerner/src/pages/Proof.jsx`:

```jsx
<Link to="/foundry/typefaces/malromur">← Málrómur</Link>
        <strong>TG Málrómur — specimen &amp; proof · 14 styles</strong>
        <span className="sp" />
```

From `kol-fxr/src/editor/ui/Find.jsx`:

```jsx
<Link className="self-start px-1.5" onClick={() => setFind({ all: true, cursor: 0 })}>See results on other pages</Link>}
        </LabeledControlSection>
      )}
    </>
```
