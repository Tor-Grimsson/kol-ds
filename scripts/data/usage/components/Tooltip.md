# Tooltip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 65 across 36 files in 7 apps
- **Weighted inbound:** 115★ across 36 edges: 7×4★ · 29×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AppItemMenuProvider, Button, ButtonSplit, CanvasEditor, CanvasFrame, CanvasGuides, CanvasRuler, CanvasStudio, CanvasZoomContext, CatalogSearch, CollectionTable, ColorInputRow and 91 more, which reach kol-chrome-vcap, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 4 | 4 | `kol-fxr/src/fx/FxScreen.jsx` |
| 4 | 3 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 4 | 3 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 4 | 3 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 4 | 3 | `kol-website/apps/media/src/App.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/ui/ImageLightbox.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/stationery/DeskViewport.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/colors/palette-toolbar.jsx` |
| 3 | 2 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 2 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| … | | _24 more_ |

## Import

```jsx
import { Tooltip } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/stationery/DeskViewport.jsx`:

```jsx
<Tooltip label="Reset zoom (⌘0)" asChild>
            <Button variant="primary" size="xs" onClick={() => setView({ zoom: 1, x: 0, y: 0 })} style={{ opacity: atRest && !showFps ? 0.55 : 1 }}>
              {Math.round(view.zoom * 100)}%
            </Button>
          </Tooltip>
```

From `kol-fxr/src/editor/library/FilesDialog.jsx`:

```jsx
<Tooltip label={saveName.trim() ? null : 'Name it first'}><Button variant="secondary" size="xs" disabled={!saveName.trim()} onClick={save}>Save current</Button></Tooltip>
            </>
```

From `kol-mirror/src/components/mirror/Console.jsx`:

```jsx
<Tooltip label={title} triggerClassName="inline-flex shrink-0">
      <Button variant="outline" size="xs" iconOnly={icon} iconSize={10} aria-label={title} onClick={onClick} />
```

From `kol-monitor/src/field/FieldFrame.jsx`:

```jsx
<Tooltip label={bypass ? 'Bypassed: click to re-engage' : 'Bypass'} asChild>
              <div onClick={onBypass} className={`size-2 shrink-0 cursor-pointer rounded-full bg-(--kol-ctl-cv-attenuate) ${bypass ? 'opacity-25' : ''}`} />
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<Tooltip label={signed ? 'Sign out' : 'Sign in'}>
        <Button iconOnly={signed ? 'user' : 'lock'} onClick={signed ? onLock : fromSettings(onLock)} aria-label={signed ? 'Sign out' : 'Sign in'} />
```
