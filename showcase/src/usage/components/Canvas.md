# Canvas

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 6 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-foundry, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/compose/CanvasArea.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/lab/views/Frame.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevType.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/views/Frame.jsx` |

## Import

```jsx
import { Canvas } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<Canvas {...canvasProps} fit={{ l: 24, r: 24 }} fitWidth={widest} zoomTo={zoomTo} layout={layout} caret={caret} edited={edited}
        onEdit={(ci) => { setEdited(ci); setSel(null); const it = findItem(layout, ci); if (it?.kind === 'glyph') setFocus(it.ch) }} />
```

From `kol-fxr/src/editor/compose/CanvasArea.jsx`:

```jsx
<Canvas aspect={a} bgColor={bgColor ?? undefined}>
              <div className="relative w-full h-full">
                {visibleLayers.map((layer) => (
                  <LayerRenderer key={layer.id} layer={layer} palette={palette} />
```

From `kol-fxr/src/pages/DevType.jsx`:

```jsx
<Canvas layout={layout} params={params} view={LAYERS} tool="select" mode="generate" caret={0} edited={-1} sel={null}
          fit={{ l: 24, r: 24 }} onSelect={() => {}} onEdit={() => {}} />
```

From `kol-foundry/tg-tools/kol-typelab/src/lab/views/Frame.jsx`:

```jsx
<Canvas {...canvasProps} layout={layout} params={params} frameT={{ z: s, x: w / 2 - 290 * s, y: base }} specFull />
```

From `kol-fxr/src/editor/compose/CanvasArea.jsx`:

```jsx
<Canvas
        aspect={aspect}
        customRatio={canvasRatio}
        bgColor={bgColor ?? undefined}
        offset={{ x: canvasX, y: canvasY }}
        showGrid={showGrid && !preview}
        showRulers={showRulers && !preview}
        /* Ruler guides render at the viewport level (full-viewport span,
         * Figma behavior) — state stays here in compose; the shell viewport
         * gets it as props, same threading as showGrid/showRulers. */
        guides={preview ? NO_GUIDES : guides}
        setGuides={setGuides}
        guidesInteractive={tool === 'select' && !drag}
        panEnabled
      >
        <ZoomProbe />
```
