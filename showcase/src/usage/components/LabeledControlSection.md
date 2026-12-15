# LabeledControlSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/nav/LabeledControlSection.jsx`
- **Real-world usages found:** 36 across 8 files in 4 apps
- **Weighted inbound:** 27★ across 8 edges — 3×4★ · 5×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-monitor
- **Drawn by:** AppItemMenuProvider, ControlSection, DeckSections, EffectBody, EffectChips, EffectSourceCard, FontWindow, HubSettings, HubSettingsRail, InspectorSection, KineticPanel, LeftRail and 43 more, which reach kol-atlas, kol-fxr, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 19 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 7 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 4 | 3 | `kol-branding/packages/kol-deck/src/DeckFile.jsx` |
| 3 | 2 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 2 | `kol-chess/src/SettingsPage.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/stage/StageParams.jsx` |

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

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<LabeledControlSection label="Mark parameters" divided>
            <MarkList marks={marks} onMarks={setMarks} rows={rack.rows} />
```

From `kol-branding/packages/kol-deck/src/DeckSettings.jsx`:

```jsx
<LabeledControlSection label="Background">
          <div className="flex flex-wrap gap-1">
            {grounds.map(([token, hex]) => (
              <ColorSwatch
                key={token}
                hex={hex}
                size={22}
                selected={background === token}
                title={token}
                onClick={() => setBackground(token)}
              />
```
