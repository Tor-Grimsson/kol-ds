# ColorSwatch

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding`
- **Origin:** `kol-fxr — inspector Fill/Stroke paint rows (Figma model)`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-branding
- **Drawn by:** ColorField, ColorInputRow, ColorPickerPopover, EyedropPick, SpectrumGrid, SwatchControls, SwatchStack, SwatchTile, WindowSwatches, which reach kol-atlas, kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorAnatomy.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |

## Import

```jsx
import { ColorSwatch } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DeckSettings.jsx`:

```jsx
<ColorSwatch
                key={token}
                hex={hex}
                size={22}
                selected={background === token}
                title={token}
                onClick={() => setBackground(token)}
              />
```

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<ColorSwatch
                        key={token}
                        hex={hex}
                        size={20}
                        selected={layer.color === token}
                        title={token}
                        onClick={() => set('color')(token)}
                      />
```

From `kol-branding/packages/kol-styleguide/src/ColorAnatomy.jsx`:

```jsx
<ColorSwatch> is rendered from `hex`.
 *   hex     — color string for the fallback ColorSwatch (ignored if `sample`).
 *   code    — token / color-mix expression string, shown in the inline <code>.
 *   caption — italic figcaption description. Author its casing at the call site.
 */
import { ColorSwatch } from '@kolkrabbi/kol-component'
import './kol-styleguide.css' // its chrome, moved from kol-theme (0.33.0)

export default function ColorAnatomy({ sample, hex, code, caption }) {
  return (
    <figure className="kol-anatomy-sample flex flex-col items-start gap-2">
      {sample ?? <ColorSwatch hex={hex} size={96} radius="sm" />
```

From `kol-branding/packages/kol-styleguide/src/ColorAnatomy.jsx`:

```jsx
<ColorSwatch hex={hex} size={96} radius="sm" />
```
