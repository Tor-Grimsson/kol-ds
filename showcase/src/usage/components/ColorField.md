# ColorField

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 41 across 23 files in 2 apps
- **Weighted inbound:** 74★ across 23 edges — 1×5★ · 3×4★ · 19×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/effects/text-outline-controls.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/effects/focus-ring-controls.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/effects/scrollbar-controls.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/effects/selection-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/duotone-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/highlighter-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/inset-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/link-underline-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/long-shadow-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/scrim-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/scroll-shadow-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/effects/skeleton-controls.jsx` |
| … | | _11 more_ |

## Import

```jsx
import { ColorField } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-colors-panel.jsx`:

```jsx
<ColorField
          key={field}
          label={t(`a11y.colors.${field}`)}
          value={colors[field]}
          onChange={(value) => setColors({ [field]: value })}
        />
```

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<ColorField
            inline
            label="Text color"
            value={insts[0]?.fill}
            onChange={(v) => onAllFill(resolveColor(v, palette) ?? v)}
            palette={palette}
          />
```

From `kol-branding/apps/brand/src/studiolab/components/effects/focus-ring-controls.jsx`:

```jsx
<ColorField
        label={t("effects.focusRing.background")}
        value={s.background}
        onChange={(background) => set({ background })}
      />
```

From `kol-branding/apps/brand/src/studiolab/components/effects/focus-ring-controls.jsx`:

```jsx
<ColorField
        label={t("effects.focusRing.component")}
        value={s.component}
        onChange={(component) => set({ component })}
      />
```

From `kol-branding/apps/brand/src/studiolab/components/effects/gradient-text-controls.jsx`:

```jsx
<ColorField
        label={s.fallback ? "Fallback color" : "Fallback color (auto)"}
        value={s.fallback ?? gradient.first}
        onChange={(fallback) => set({ fallback })}
      />
```
