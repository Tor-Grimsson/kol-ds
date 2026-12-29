# Rail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 26 across 19 files in 5 apps
- **Weighted inbound:** 58★ across 19 edges: 1×4★ · 18×3★
- **Used in:** kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** CategoryScreen, DeckScreenChrome, DocsRail, EditorRightRail, EditorShell, EffectScreen, EntryScreen, HomeRail, LabeledControlSection, LeftRail, RackCase, RackRow and 28 more, which reach kol-branding, kol-chrome-vcap, kol-foundry, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 2 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 2 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src/shop/BuyPanel.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-a/shop/BuyPanel.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/shop/BuyPanel.jsx` |
| 3 | 1 | `kol-chess/src/screens/BoardRails.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TuneMode.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/MobileStudio.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| 3 | 1 | `kol-monitor/src/pages/CreatePage.jsx` |
| … | | _7 more_ |

## Import

```jsx
import { Rail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/BoardRails.jsx`:

```jsx
<Rail mode="docked" side="right" aria-label="Analysis"
        header={<RailHeader docked title="Analysis" actions={<Tooltip label="Hide the right rail" shortcut="]" triggerClassName="inline-flex"><Button iconOnly="panel-right" aria-label="Hide the right rail" onClick={onHide} iconSize={16} />
```

From `kol-fxr/src/fx/FxScreen.jsx`:

```jsx
<Rail mode="docked" side="left" aria-label="Input source" header={header}>
              <SourceRail s={fx.source} set={setSource} yours={YOURS} onUpload={upload} onLibrary={() => setLibraryOpen(true)} onPick={pick} />
```

From `kol-website/apps/foundry/src/shop/BuyPanel.jsx`:

```jsx
<Rail open side="right" variant="site" width={RAIL_W} onClose={onClose}
        footer={<Button size="lg" variant="accent" disabled={!ready} onClick={add} className="w-full justify-between">
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<Rail role="patch" open={open} onClose={onClose} header={<RailHeader title="Patch table" />
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<Rail mode="docked" side="right" aria-label="Case" header={<RailHeader docked title="Case" subtitle={totalModules} />
```
