# LabeledControlSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/nav/LabeledControlSection.jsx`
- **Real-world usages found:** 173 across 50 files in 6 apps
- **Weighted inbound:** 172★ across 50 edges: 22×4★ · 28×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor
- **Drawn by:** AppItemMenuProvider, DeckSections, EditBar, EffectBody, EffectChips, EffectSourceCard, EndPointSelect, FontBar, FontWindow, HubSettings, HubSettingsRail, KineticPanel and 37 more, which reach kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 19 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 10 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 9 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 9 | `kol-fxr/src/typelab/RailSections.jsx` |
| 4 | 8 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 4 | 8 | `kol-fxr/src/fx/SourceRail.jsx` |
| 4 | 7 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 4 | 7 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 6 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 6 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 4 | 5 | `kol-fxr/src/editor/labs/Parts.jsx` |
| … | | _38 more_ |

## Import

```jsx
import { LabeledControlSection } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckSettings.jsx`:

```jsx
<LabeledControlSection label="Identity">
          <LabeledControl label="Deck name">
            <Input size="xs" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
```

From `kol-chess/src/insights/OpeningAutopsy.jsx`:

```jsx
<LabeledControlSection variant="editor" label={`${l.label}, as ${l.side}`} collapsible defaultOpen={open} key={String(open)}>
      <div className="flex flex-col gap-3">
        <Badges l={l} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<LabeledControlSection variant="float" label="Clip" rowGap={2}>
        <LabeledControl variant="float" horizontal label="Seconds">
          <Input variant="float" size="sm" className="w-full" type="number" min={1} max={60} value={motion.duration} data-duration
            onChange={(e) => { const n = Number(e.target.value); if (n >= 1 && n <= 60) setMotion((m) => ({ ...(m || newMotion()), duration: n })) }} />
```

From `kol-fxr/src/editor/labs/FromPicture.jsx`:

```jsx
<LabeledControlSection variant="editor">
        <div className="flex flex-col gap-2">
          {pic && <PictureThumb pic={pic} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<LabeledControlSection label="Patch matrix">
          {cables.length === 0 ? <RailHint>No cables</RailHint> : <Table variant="simple" compact width="column" columns={columns} rows={rows} className="w-full" />
```
