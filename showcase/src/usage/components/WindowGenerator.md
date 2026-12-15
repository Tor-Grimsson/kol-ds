# WindowGenerator

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/generate/GeneratorWindow.jsx` |

## Import

```jsx
import { WindowGenerator } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/generate/GeneratorWindow.jsx`:

```jsx
<WindowGenerator
      tool={tm}
      title={name}
      kind={family?.label ?? win.kind}
      dock={[family?.label, win.kind, name].filter(Boolean)}
      {...imageDrop(t)}
      steps={sections}
      step={current.key}
      onStep={setSection}
      params={params}
      groups={simple}
      advanced={advanc
```
