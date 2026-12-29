# RailHeader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 10 across 7 files in 4 apps
- **Weighted inbound:** 22★ across 7 edges: 1×4★ · 6×3★
- **Used in:** kol-chess, kol-fxr, kol-mirror, kol-monitor
- **Drawn by:** DeckScreenChrome, EditorRightRail, HomeRail, LabeledControlSection, LeftRail, RailFile, RailFileDetails, RailFileImages, RailFileInfo, RailModules, RailModulesCase, RailModulesParked and 11 more, which reach kol-branding, kol-chrome-vcap, kol-foundry, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 2 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 1 | `kol-chess/src/screens/BoardRails.jsx` |
| 3 | 1 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/Workbench.jsx` |
| 3 | 1 | `kol-monitor/src/pages/CreatePage.jsx` |

## Import

```jsx
import { RailHeader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/BoardRails.jsx`:

```jsx
<RailHeader docked title="Analysis" actions={<Tooltip label="Hide the right rail" shortcut="]" triggerClassName="inline-flex"><Button iconOnly="panel-right" aria-label="Hide the right rail" onClick={onHide} iconSize={16} />
```

From `kol-fxr/src/morfx/MorfxScreen.jsx`:

```jsx
<RailHeader docked size="sm" title="Morfx" subtitle="Type under a field" />
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<RailHeader docked title="Case" subtitle={totalModules} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailHeader title="Patch table" />
```

From `kol-fxr/src/fx/FxScreen.jsx`:

```jsx
<RailHeader docked size="sm"
      title={(
        <span ref={fileAt} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
          <ButtonSplit variant="ghost" menuLabel="File menu" menuOpen={menu === 'file'} onMenu={() => setMenu((m) => (m === 'file' ? null : 'file'))}
            onRename={(text) => { const n = text.trim(); if (n) setFile((f) => ({ ...f, name: n })) }} renameValue={file.name}
            className={`min-w-0 ${menu === 'file' ? 'is-open' : ''}`} />
```
