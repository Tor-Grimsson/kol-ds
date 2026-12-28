# Swatch

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding`
- **Real-world usages found:** 6 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-branding
- **Drawn by:** ColorInputRow, Eyedropper, PickerFill, SwatchGrid, SwatchStack, SwatchTile, WindowSwatches, which reach kol-fxr, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/color-list.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorAnatomy.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/DeckSettings.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |

## Import

```jsx
import { Swatch } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckSettings.jsx`:

```jsx
<Swatch frame
                key={token}
                hex={hex}
                size={22}
                selected={background === token}
                title={token}
                onClick={() => setBackground(token)}
              />
```

From `kol-branding/apps/brand/src/deck/SlideInspector.jsx`:

```jsx
<Swatch frame
                        key={token}
                        hex={hex}
                        size={20}
                        selected={layer.color === token}
                        title={token}
                        onClick={() => set('color')(token)}
                      />
```

From `kol-branding/apps/brand/src/studiolab/components/backgrounds/color-list.jsx`:

```jsx
<Swatch
          label="Background color"
          value={settings.background}
          onChange={(background) => update({ background })}
        />
```

From `kol-branding/apps/brand/src/studiolab/components/backgrounds/color-list.jsx`:

```jsx
<Swatch label={`Color ${index + 1}`} value={color} onChange={(value) => setColor(index, value)} />
```

From `kol-branding/packages/kol-styleguide/src/ColorAnatomy.jsx`:

```jsx
<Swatch> is rendered from `hex`.
 *   hex: color string for the fallback Swatch (ignored if `sample`).
 *   code: token / color-mix expression string, shown in the inline <code>.
 *   caption: italic figcaption description. Author its casing at the call site.
 */
import { Swatch } from '@kolkrabbi/kol-component'
import './kol-styleguide.css' // its chrome, moved from kol-theme (0.33.0)

export default function ColorAnatomy({ sample, hex, code, caption }) {
  return (
    <figure className="kol-anatomy-sample flex flex-col items-start gap-2">
      {sample ?? <Swatch frame hex={hex} size={96} radius="sm" />
```
