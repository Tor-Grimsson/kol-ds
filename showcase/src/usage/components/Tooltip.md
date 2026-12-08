# Tooltip

- **Package:** `@kolkrabbi/kol-component`
- **Category:** utilities
- **Real-world usages found:** 107 across 57 files in 6 apps
- **Weighted inbound:** 182★ across 57 edges — 11×4★ · 46×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 4 | 7 | `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx` |
| 4 | 4 | `kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx` |
| 4 | 4 | `kol-fxr/src/editor/ui/FileCard.jsx` |
| 4 | 3 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 4 | 3 | `kol-fxr/src/editor/play/Present.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/generate/GeneratorWindow.jsx` |
| 4 | 3 | `kol-fxr/src/writer/Writer.jsx` |
| 4 | 3 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 4 | 3 | `kol-website/apps/media/src/App.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/ui/ImageLightbox.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/colors/palette-toolbar.jsx` |
| … | | _45 more_ |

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

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<Tooltip label="Duplicate element"><Button
                tone="ghost" size={cs} quiet iconOnly="copy" iconSize={12}
                aria-label="Duplicate element"
                onClick={(e) => { e.stopPropagation(); duplicate(i) }}
              />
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
