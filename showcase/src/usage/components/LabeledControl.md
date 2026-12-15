# LabeledControl

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr`
- **Real-world usages found:** 103 across 17 files in 3 apps
- **Weighted inbound:** 60★ across 17 edges — 9×4★ · 8×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr
- **Drawn by:** ControlSection, CurveEditor, DeckSections, EffectBody, EffectChips, EffectSourceCard, FontWindow, HomePhone, InspectorSection, KineticPanel, LabeledControlSection, LineSwellSettings and 51 more, which reach kol-atlas, kol-chess, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 23 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 14 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 14 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 11 | `kol-fxr/src/typelab/RailSections.jsx` |
| 4 | 8 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 7 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 4 | 7 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Effects.jsx` |
| 3 | 2 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Generate.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| … | | _5 more_ |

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

From `kol-fxr/src/editor/labs/Generate.jsx`:

```jsx
<LabeledControl horizontal label="Style">
          <Dropdown fused={false} className="min-w-0 flex-1" value={style.id} options={LISTED_STYLES.map((s) => ({ value: s.id, label: s.label }))} onChange={pickStyle} />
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
