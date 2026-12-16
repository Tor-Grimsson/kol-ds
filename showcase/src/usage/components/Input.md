# Input

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/ui/HomeRail.jsx#L86-L87`
- **Real-world usages found:** 120 across 71 files in 7 apps
- **Weighted inbound:** 223★ across 71 edges — 10×4★ · 61×3★
- **Used in:** kol-atlas, kol-branding, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AccountForm, AddLayerButton, AppFloatNav, AppItemMenuProvider, CatalogLibrary, ColorInputRow, ColorPickerPopover, CommandOverlay, CurveEditor, DeckSections, Dialog, DocsCopyPage and 105 more, which reach kol-chess, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 4 | 9 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/ai-key-panel.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/pages/Login.jsx` |
| 4 | 3 | `kol-atlas/apps/workspace/src/components/lockup/LiveLockup.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src/shop/CartPanel.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src-a/shop/CartPanel.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src-c/shop/CartPanel.jsx` |
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/accessibility/targets-panel.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/export/token-settings.jsx` |
| … | | _59 more_ |

## Import

```jsx
import { Input } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/workspace/login/Login.jsx`:

```jsx
<Input type="password" autoComplete="current-password" autoFocus placeholder="Password" aria-label="Password" size="md"
          value={password} onChange={(e) => setPassword(e.target.value)} className="w-full" />
```

From `kol-branding/apps/brand/src/studiolab/components/accessibility/targets-panel.jsx`:

```jsx
<Input
              value={target.label}
              aria-label="Target label"
              onChange={(event) => patch(target.id, { label: event.target.value })}
              className="h-8 text-xs"
            />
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

From `kol-monitor/src/rack/ModuloSidebar.jsx`:

```jsx
<Input
                size="sm"
                chars={3}
                suffix="%"
                inputMode="numeric"
                inputClassName="text-right"
                value={zoomInput}
                onFocus={(e) =>
```
