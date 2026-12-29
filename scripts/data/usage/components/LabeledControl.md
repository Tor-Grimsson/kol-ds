# LabeledControl

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 151 across 39 files in 7 apps
- **Weighted inbound:** 135★ across 39 edges: 18×4★ · 21×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** ControlsCard, CurveEditor, DeckSections, EffectBody, EffectChips, EffectSourceCard, EnvelopeGenerator, EnvelopeModeToggle, FontWindow, KineticPanel, LineSwellSettings, ModalRollScopes and 42 more, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 23 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 18 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 15 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 9 | `kol-fxr/src/typelab/RailSections.jsx` |
| 4 | 8 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 7 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 4 | 7 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 5 | `kol-fxr/src/editor/shell/export/WindowClip.jsx` |
| 4 | 4 | `kol-fxr/src/fx/SourceRail.jsx` |
| 4 | 3 | `kol-chess/src/play/NewGamePhone.jsx` |
| 4 | 3 | `kol-chess/src/screens/Play.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Parts.jsx` |
| … | | _27 more_ |

## Import

```jsx
import { LabeledControl } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckSettings.jsx`:

```jsx
<LabeledControl label="Deck name">
            <Input size="xs" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
```

From `kol-chess/src/play/NewGame.jsx`:

```jsx
<LabeledControl label={label}>
      <MenuDropdown variant="primary" size="md" className="w-full" ariaLabel={label} value={String(value)} options={options} onChange={onChange} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<LabeledControl key={k} variant="float" horizontal label={d.label} hint={fmt(k, params[k])}>
        <Slider variant="float" min={d.min} max={d.max} step={d.step || 1} value={params[k]} onChange={(x) => setParam(k, x)} data-param={k} />
```

From `kol-fxr/src/editor/labs/Generate.jsx`:

```jsx
<LabeledControl horizontal label="Style">
          <RailDropdown name="style" className="min-w-0 flex-1" value={style.id} options={LISTED_STYLES.map((s) => ({ value: s.id, label: s.label }))} onChange={pickStyle} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<LabeledControl label="From" align="fill" labelWidth="auto">
            <div className="flex w-full gap-2"><MenuDropdown size="sm" className="flex-1 min-w-0" options={fromOptions} value={pick.from} onChange={(v) => setPick({ from: v, to: '' })} ariaLabel="From" />
```
