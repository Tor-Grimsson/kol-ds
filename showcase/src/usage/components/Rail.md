# Rail

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 25 across 20 files in 5 apps
- **Weighted inbound:** 60★ across 20 edges — 20×3★
- **Used in:** kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AppShell, CategoryScreen, CollectionTable, ControlSection, DeckScreenChrome, DocsRail, EditorRightRail, EditorShell, EffectScreen, EntryScreen, HomePhone, HomeRail and 45 more, which reach kol-atlas, kol-branding, kol-foundry, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 3 | 2 | `kol-monitor/src/modules/utility/Case.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src/shop/BuyPanel.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-a/shop/BuyPanel.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/shop/BuyPanel.jsx` |
| 3 | 1 | `kol-chess/src/board/Stage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| 3 | 1 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/ModuloSidebar.jsx` |
| … | | _8 more_ |

## Import

```jsx
import { Rail } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<Rail side="bottom" grabber open onClose={noop} header="Comments" height="calc(100% - 118px)" edge={false} shadow={false}>
          <MobileEmptyState title="No comments in this page" lines={['Give feedback, ask a question, or just', 'leave a note of appreciation. Tap and', 'hold anywhere in the file to leave a', 'comment.']} className="mt-[270px]" />
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<Rail role="patch" open={open} onClose={onClose}
      header={<RailHeader title="Patch table" />
```

From `kol-website/apps/foundry/src/shop/BuyPanel.jsx`:

```jsx
<Rail open side="right" variant="site" width={RAIL_W} onClose={onClose}
        footer={<Button size="lg" tone="accent" disabled={!ready} onClick={add} className="w-full justify-between">
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<Rail role="patch" open={open} onClose={onClose} header={<RailHeader title="Patch table" />
```

From `kol-chess/src/board/Stage.jsx`:

```jsx
<Rail tab={railTab} />
```
