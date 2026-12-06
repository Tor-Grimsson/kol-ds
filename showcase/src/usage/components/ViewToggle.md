# ViewToggle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 9 across 7 files in 3 apps
- **Weighted inbound:** 22★ across 7 edges — 1×4★ · 6×3★
- **Used in:** kol-branding, kol-foundry, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckEditor.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/Brand.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/specimens/shared/GridToggle.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/_extra/GridToggle.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |

## Import

```jsx
import { ViewToggle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<ViewToggle variant="icon" tone="sunken" viewMode={locked ? 'lock' : 'edit'} onViewChange={(v) => setLocked(v === 'lock')}
            options={[{ value: 'edit', label: 'Edit', icon: 'pen-nib' }, { value: 'lock', label: 'Lock', icon: 'lock' }]} />
```

From `kol-foundry/tools/kol-kerner/src/specimens/shared/GridToggle.jsx`:

```jsx
<ViewToggle
        variant="icon"
        viewMode={getModeValue()}
        onViewChange={(mode) => {
          onToggle(mode)
        }}
        options={[
          { value: 'both', label: 'Column + Baseline', icon: 'grid' },
          { value: 'columns', label: 'Columns only', icon: 'columns' },
          { value: 'off', label: 'Hide grid', icon: 'eye-off' }
        ]}
      />
```

From `kol-website/apps/record/src/brand/pages/IconsGallery.jsx`:

```jsx
<ViewToggle tone="sunken" variant="icon" options={GROUNDS} viewMode={ground} onViewChange={setGroundOverride} />
```

From `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/_extra/GridToggle.jsx`:

```jsx
<ViewToggle
        variant="icon"
        viewMode={getModeValue()}
        onViewChange={(mode) => {
          onToggle(mode)
        }}
        options={[
          { value: 'both', label: 'Column + Baseline', icon: 'grid-04' },
          { value: 'columns', label: 'Columns only', icon: 'grid-02' },
          { value: 'off', label: 'Hide grid', icon: 'grid-01' }
        ]}
      />
```

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<ViewToggle variant="icon" tone="sunken" viewMode={layer.align} onViewChange={set('align')} options={ALIGN_H} />
```
