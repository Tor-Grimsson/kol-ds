# Tooltip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 58 across 33 files in 6 apps
- **Weighted inbound:** 105★ across 33 edges — 6×4★ · 27×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** ActionButton, AddLayerButton, AppFloatNav, AppItemMenuProvider, Button, ButtonGroup, ButtonSplit, Canvas, CanvasEditor, CanvasFrame, CanvasGuides, CanvasRuler and 127 more, which reach kol-atlas, kol-chess, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 4 | 3 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 4 | 3 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 4 | 3 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 3 | `kol-website/apps/media/src/App.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/ui/ImageLightbox.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/colors/palette-toolbar.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 2 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 2 | `kol-monitor/src/modules/parametric/ModuleHeader.jsx` |
| … | | _21 more_ |

## Import

```jsx
import { Tooltip } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/colors/palette-toolbar.jsx`:

```jsx
<Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" onClick={undo} disabled={!canUndo} aria-label={t("common.undo")}>
            <Undo2 />
```

From `kol-fxr/src/editor/library/FilesDialog.jsx`:

```jsx
<Tooltip label={saveName.trim() ? null : 'Name it first'}><Button tone="primary" size="sm" disabled={!saveName.trim()} onClick={save}>Save current</Button></Tooltip>
            </>
```

From `kol-mirror/src/components/mirror/Console.jsx`:

```jsx
<Tooltip label={title} triggerClassName="inline-flex shrink-0">
      <Button tone="outline" size="xs" iconOnly={icon} iconSize={10} aria-label={title} onClick={onClick} />
```

From `kol-monitor/src/components/FpsChip.jsx`:

```jsx
<Tooltip label="Framerate — press F to hide">
        <span className="rounded border border-oq-08 bg-surface-secondary px-2 py-1 kol-mono-12 text-emphasis tabular-nums">{fps} fps</span>
      </Tooltip>
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<Tooltip label={signed ? 'Sign out' : 'Sign in'}>
        <IconFrame name={signed ? 'user' : 'lock'} variant="nav" size="sm" onClick={onLock} aria-label={signed ? 'Sign out' : 'Sign in'} />
```
