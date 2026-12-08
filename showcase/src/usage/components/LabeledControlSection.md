# LabeledControlSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 144 across 50 files in 5 apps
- **Weighted inbound:** 168★ across 50 edges — 18×4★ · 32×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 11 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 10 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 8 | `kol-fxr/src/deck/DeckSections.jsx` |
| 4 | 8 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 7 | `kol-fxr/src/editor/labs/Effect.jsx` |
| 4 | 7 | `kol-fxr/src/editor/labs/Kinetic.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 5 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 4 | 5 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 5 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 5 | `kol-fxr/src/typelab/RailSections.jsx` |
| … | | _38 more_ |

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

From `kol-fxr/src/deck/DeckSections.jsx`:

```jsx
<LabeledControlSection label="Selection colours">
          {shown.map((c) => (
            <div key={c} className="flex" data-selection-colour={c}><Colour label="Selection colour" value={c} onChange={(v) => v && (layers.length ? recolor(c, v) : recolorSlide(c, v))} />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<LabeledControlSection label="Mark parameters" divided>
            <MarkList marks={marks} onMarks={setMarks} rows={rack.rows} />
```
