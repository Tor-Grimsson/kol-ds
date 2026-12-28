# ControlGroup

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 42 across 26 files in 5 apps
- **Weighted inbound:** 83★ across 26 edges: 5×4★ · 21×3★
- **Used in:** kol-branding, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** EndPointSelect, EnvelopeGenerator, EnvelopeModeToggle, KineticPanel, MotionWindow, ParamSheet, PickerFill, PopoverEffect, PopoverTypeSettings, RailCameraPoses, RailForms, RailTweaks and 9 more, which reach kol-chess, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/foundry/TypeTester.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/foundry/TypefaceVariablePreview.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/ExpressionReference.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/TrailUnit.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Parts.jsx` |
| … | | _14 more_ |

## Import

```jsx
import { ControlGroup } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<ControlGroup min={2} max={32} value={perRow} onChange={setPerRow} formatValue={(v) => String(v)} chars={3} aria-label="Per row">
                <ControlSlider length={120} />
```

From `kol-fxr/src/fx/Rows.jsx`:

```jsx
<ControlGroup className="min-w-0 flex-1" aria-label={label} value={Number(v)} min={p.min} max={p.max} step={step}
        formatValue={(x) => `${dec ? Number(x).toFixed(dec) : x}${p.unit ?? ''}`} onChange={(x) => set(p.key, x)}>
        <ControlSlider />
```

From `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx`:

```jsx
<ControlGroup
                      size="sm"
                      chars={6}
                      min={primarySpec.min}
                      max={primarySpec.max}
                      step={primarySpec.step}
                      value={fxItem.params[primaryKey] ?? primarySpec.default}
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<ControlGroup min={40} max={200} step={2} value={rack.caseHp} onChange={rack.setCaseHp} readout="text" formatValue={(v) => `${v}HP`} aria-label="Case HP" className="w-full"><ControlSlider />
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<ControlGroup id={id} min={min} max={max} value={value} onChange={onChange} readout="text" formatValue={formatValue} chars={6} className="w-full"><ControlSlider />
```
