# ColorSwatch

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 7 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ColorAnatomy.jsx` |
| 3 | 2 | `kol-fxr/src/editor/compose/inspectors/ColorField.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx` |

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

From `kol-fxr/src/editor/compose/inspectors/ColorField.jsx`:

```jsx
<ColorSwatch
            hex={resolved}
            size={inBar ? 'control-sm' : (inline ? 24 : 32)}
            showTransparent={isNone}
            transparentTone={isStroke ? 'error' : 'warning'}
            hoverable={false}
            className="border border-oq-08"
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

From `kol-fxr/src/editor/compose/inspectors/ColorField.jsx`:

```jsx
<ColorSwatch
                  key={ref.value}
                  hex={resolveColor(ref.value, palette) ?? '#000000'}
                  size="fill"
                  selected={value === ref.value}
                  title={ref.label}
                  onClick={() => { onChange(ref.value); close() }}
                />
```

From `kol-fxr/src/editor/shell/windows/WindowSwatches.jsx`:

```jsx
<ColorSwatch size={16} hex={hex ?? undefined} showTransparent={!hex} title={name} aria-label={name} onClick={onClick} data-swatch-fixed={name} />
```
