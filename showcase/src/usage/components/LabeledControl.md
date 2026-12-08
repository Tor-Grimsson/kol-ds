# LabeledControl

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 217 across 50 files in 3 apps
- **Weighted inbound:** 173★ across 50 edges — 23×4★ · 27×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 23 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 14 | `kol-fxr/src/editor/shell/export/WindowExport.jsx` |
| 4 | 13 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 13 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 12 | `kol-fxr/src/editor/labs/Kinetic.jsx` |
| 4 | 11 | `kol-fxr/src/typelab/RailSections.jsx` |
| 4 | 10 | `kol-fxr/src/deck/DeckSections.jsx` |
| 4 | 9 | `kol-fxr/src/writer/Writer.jsx` |
| 4 | 8 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 7 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 6 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/windows/Profile.jsx` |
| … | | _38 more_ |

## Import

```jsx
import { LabeledControl } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DeckSettings.jsx`:

```jsx
<LabeledControl label="Deck name">
            <Input size="sm" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<LabeledControl key={k} variant="float" horizontal label={d.label} hint={fmt(k, params[k])}>
        <Slider variant="float" min={d.min} max={d.max} step={d.step || 1} value={params[k]} onChange={(x) => setParam(k, x)} data-param={k} />
```

From `kol-fxr/src/deck/DeckSections.jsx`:

```jsx
<LabeledControl variant="kolbox" horizontal label="Font">
            <Dropdown variant="kolbox" ariaLabel="Font" className="min-w-0 flex-1" options={FONT_OPTIONS} value={one.font ?? 'sans'} onChange={set('font')} data-text-font />
```

From `kol-branding/packages/kol-deck/src/DeckSettings.jsx`:

```jsx
<LabeledControl label="Date line">
            <Input size="sm" className="w-full" value={date} onChange={(e) => setDate(e.target.value)} />
```

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<LabeledControl label="Font">
                  <Dropdown size="sm" className="w-full" options={FONT_OPTIONS} value={layer.font ?? 'sans'} onChange={set('font')} />
```
