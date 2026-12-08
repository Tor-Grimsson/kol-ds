# CopyButton

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 14 across 11 files in 2 apps
- **Weighted inbound:** 34★ across 11 edges — 1×4★ · 10×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/export/asset-exports.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/social/social-export-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/dna-result-editor.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/color-input.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/export/brand-asset-exports.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/export/code-block.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/export/export-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/icons/icon-preview.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/typography/clamp-generator.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/typography/scale-table.jsx` |
| 3 | 1 | `kol-fxr/src/docs/Blocks.jsx` |

## Import

```jsx
import { CopyButton } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/brand-dna/dna-result-editor.jsx`:

```jsx
<CopyButton
                value={color.hex.toUpperCase()}
                label={`Copy ${color.hex.toUpperCase()}`}
                toastMessage={`Copied ${color.hex.toUpperCase()}`}
                className="size-7 shrink-0"
              />
```

From `kol-fxr/src/docs/Blocks.jsx`:

```jsx
<CopyButton text={b.code} label="Copy" confirmLabel="Copy" />
```

From `kol-branding/apps/brand/src/studiolab/components/colors/color-input.jsx`:

```jsx
<CopyButton
        value={formatted}
        label={t("colors.input.copy", { format: format.toUpperCase() })}
        className="size-8"
        toastMessage={t("colors.copied", { value: formatted })}
      />
```

From `kol-branding/apps/brand/src/studiolab/components/export/asset-exports.jsx`:

```jsx
<CopyButton value={backgroundStyles} variant="outline" size="sm" toastMessage="Background CSS copied">
                CSS
              </CopyButton>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadText(backgroundSvg, `background-${background.kind}.svg`)}
              >
                <Download />
```

From `kol-branding/apps/brand/src/studiolab/components/export/asset-exports.jsx`:

```jsx
<CopyButton value={effectsCss} variant="outline" size="sm" toastMessage="Effects CSS copied">
                CSS
              </CopyButton>
              <Button variant="outline" size="sm" onClick={() => downloadText(effectsCss, "effects.css")}>
                <Download />
```
