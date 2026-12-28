# Rail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 28 across 20 files in 4 apps
- **Weighted inbound:** 61★ across 20 edges: 1×4★ · 19×3★
- **Used in:** kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AppShell, CatalogFrame, CatalogHome, CategoryScreen, DeckScreenChrome, DocsRail, EditorRightRail, EditorShell, EffectScreen, EntryScreen, HomePhone, HomeRail and 39 more, which reach kol-branding, kol-chess, kol-foundry, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 2 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 2 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 2 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src/shop/BuyPanel.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-a/shop/BuyPanel.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/shop/BuyPanel.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TuneMode.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/MobileStudio.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| … | | _8 more_ |

## Import

```jsx
import { Rail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<Rail side="bottom" grabber open onClose={noop} header="Comments" height="calc(100% - 118px)" edge={false} shadow={false}>
          <EmptyState size="phone" title="No comments in this page" description={['Give feedback, ask a question, or just', 'leave a note of appreciation. Tap and', 'hold anywhere in the file to leave a', 'comment.']} className="mt-[270px]" />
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

From `kol-fxr/src/fx/FxScreen.jsx`:

```jsx
<Rail mode="docked" side="left" aria-label="Input source" header={header}>
              <SourceRail s={fx.source} set={setSource} yours={YOURS} onUpload={upload} onLibrary={() => setLibraryOpen(true)} onPick={pick} />
```
