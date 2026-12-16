# LabeledControlSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/nav/LabeledControlSection.jsx`
- **Real-world usages found:** 115 across 30 files in 5 apps
- **Weighted inbound:** 104★ across 30 edges — 14×4★ · 16×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-monitor
- **Drawn by:** AppItemMenuProvider, ControlSection, DeckSections, EffectBody, EffectChips, EffectSourceCard, FontWindow, HubSettings, HubSettingsRail, InspectorSection, KineticPanel, LeftRail and 43 more, which reach kol-atlas, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 19 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 10 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 8 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 8 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 4 | 7 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 4 | 7 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 6 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 4 | 5 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 4 | 5 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 5 | `kol-fxr/src/typelab/RailSections.jsx` |
| 4 | 4 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| … | | _18 more_ |

## Import

```jsx
import { LabeledControlSection } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DeckSettings.jsx`:

```jsx
<LabeledControlSection label="Identity">
          <LabeledControl label="Deck name">
            <Input size="sm" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
```

From `kol-chess/src/SettingsPage.jsx`:

```jsx
<LabeledControlSection label="ABOUT">
            <SettingsLinks links={LINKS} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<LabeledControlSection variant="float" label="Clip" rowGap={2}>
        <LabeledControl variant="float" horizontal label="Seconds">
          <Input variant="float" size="sm" className="w-full" type="number" min={1} max={60} value={motion.duration} data-duration
            onChange={(e) => { const n = Number(e.target.value); if (n >= 1 && n <= 60) setMotion((m) => ({ ...(m || newMotion()), duration: n })) }} />
```

From `kol-fxr/src/editor/labs/Generate.jsx`:

```jsx
<LabeledControlSection variant="editor">
        <LabeledControl horizontal label="Style">
          <Dropdown fused={false} className="min-w-0 flex-1" value={style.id} options={LISTED_STYLES.map((s) => ({ value: s.id, label: s.label }))} onChange={pickStyle} />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<LabeledControlSection label="Mark parameters" divided>
            <MarkList marks={marks} onMarks={setMarks} rows={rack.rows} />
```
