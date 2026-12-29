# LabeledControl

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 133 across 39 files in 7 apps
- **Weighted inbound:** 134★ across 39 edges: 17×4★ · 22×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** ControlsCard, CurveEditor, DeckSections, EffectBody, EffectChips, EffectSourceCard, EnvelopeGenerator, EnvelopeModeToggle, FontWindow, KineticPanel, LineSwellSettings, MobileWork and 43 more, which reach kol-chrome-vcap

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 19 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 18 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 9 | `kol-fxr/src/typelab/RailSections.jsx` |
| 4 | 8 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 7 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 4 | 7 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 5 | `kol-fxr/src/editor/shell/export/WindowClip.jsx` |
| 4 | 4 | `kol-fxr/src/fx/SourceRail.jsx` |
| 4 | 3 | `kol-chess/src/play/NewGamePhone.jsx` |
| 4 | 3 | `kol-chess/src/screens/Play.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 4 | 3 | `kol-fxr/src/editor/pages/Labs.jsx` |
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
<LabeledControl key={key} horizontal label={label} labelWidth={labelWidth}>{node}</LabeledControl>
  const end = (node) => <span className="flex w-full items-center justify-end gap-1">{node}</span>
  const number = (hook, value, commit) => <span className="flex w-full" {...hook}><Input className="w-full" value={String(value)} onCommit={(text) => { const n = Number(text); if (text.trim() !== '' && Number.isFinite(n)) commit(n) }} />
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
