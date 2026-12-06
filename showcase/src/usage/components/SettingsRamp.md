# SettingsRamp

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/generate/ModalSettings.jsx` |

## Import

```jsx
import { SettingsRamp } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/generate/ModalSettings.jsx`:

```jsx
<SettingsRamp key={x.id} label={x.name} value={t.valueOf(x)} onChange={x.bind ? t.set(x) : () => {}} curves={x.curves ?? CURVES} disabled={!t.isLive(x)} data-control={x.name} />
```
