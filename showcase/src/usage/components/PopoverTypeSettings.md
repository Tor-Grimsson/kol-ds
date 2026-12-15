# PopoverTypeSettings

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Type lab
- **Tags:** `family/type-lab` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |

## Import

```jsx
import { PopoverTypeSettings } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/Typography.jsx`:

```jsx
<PopoverTypeSettings anchor={setAnchor} open={open === 'settings'} onClose={() => close('settings')} layer={layer} set={set} patch={edit.patch}
        features={{ ...feats, on: (tag) => featureOn(layer, tag) }} cases={caseTabs(feats)} picker={PopoverSolid} {...typeSettings(layer)} />
```
