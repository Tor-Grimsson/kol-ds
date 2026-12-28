# Input

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/ui/HomeRail.jsx#L86-L87`
- **Real-world usages found:** 125 across 79 files in 7 apps
- **Weighted inbound:** 245★ across 79 edges: 8×4★ · 71×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AccountForm, AppItemMenuProvider, ButtonSplit, CatalogLibrary, CollectionTable, ColorInputRow, CommandOverlay, ContentFilters, ControlGroup, CurveEditor, DeckSections, DetailsOverlay and 101 more, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 4 | 9 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/ai-key-panel.jsx` |
| 4 | 3 | `kol-monitor/src/pages/CreatePage.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src/shop/CartPanel.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src-a/shop/CartPanel.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src-c/shop/CartPanel.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/deck/DeckSettings.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/accessibility/targets-panel.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/export/token-settings.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/svg/paint-editor.jsx` |
| … | | _67 more_ |

## Import

```jsx
import { Input } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/accessibility/targets-panel.jsx`:

```jsx
<Input
              value={target.label}
              aria-label="Target label"
              onChange={(event) => patch(target.id, { label: event.target.value })}
              className="h-8 text-xs"
            />
```

From `kol-chess/src/play/NewGame.jsx`:

```jsx
<Input type="search" size="xs" placeholder="Find an opponent" aria-label="Find an opponent" value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') onFinding?.(false); else if (e.key === 'Enter' && shown[0]) choose(shown[0].key) }} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<Input variant="float" size="sm" className="w-full" type="number" min={1} max={60} value={motion.duration} data-duration
            onChange={(e) => { const n = Number(e.target.value); if (n >= 1 && n <= 60) setMotion((m) => ({ ...(m || newMotion()), duration: n })) }} />
```

From `kol-fxr/src/editor/compose/inspectors/NumberField.jsx`:

```jsx
<Input
      {...(inputProps.chars ? { type: 'text', inputMode: 'decimal' } : { type: 'number' })}
      {...inputProps}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => { onCommit(draft); setDraft(String(value)) }}
      onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
    />
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<Input size="xs" value={String(Math.round(zoom * 100))} suffix="%" inputMode="numeric" aria-label="Zoom" className="min-w-0 flex-1"
                  onCommit={(v) => { const n = parseInt(v, 10); if (!isNaN(n)) zoomTo(n / 100) }} />
```
