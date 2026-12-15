# QuickLookFrame

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-branding
- **Drawn by:** DocumentEditor, MediaInspector, MediaPlayer, MediaViewer, which reach kol-atlas, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/A4Pages.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/lab/ModalLab.jsx` |

## Import

```jsx
import { QuickLookFrame } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/A4Pages.jsx`:

```jsx
<QuickLookFrame
            title={label}
            nav={{ index: page, total: pageCount, onPrev: () => setAt((i) => (i - 1 + pageCount) % pageCount), onNext: () => setAt((i) => (i + 1) % pageCount) }}
          >
            <div className="flex justify-center p-6 print:p-0">{sheets}</div>
          </QuickLookFrame>
        </div>
      </>
```

From `kol-branding/packages/kol-styleguide/src/lab/ModalLab.jsx`:

```jsx
<QuickLookFrame title={<span className="kol-eyebrow">
```
