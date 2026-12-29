# MobileTools

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** MobileStart, MobileWork, which reach kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/phone/WorkHead.jsx` |

## Import

```jsx
import { MobileTools } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/phone/WorkHead.jsx`:

```jsx
<MobileTools tools={[
        { icon: tr.playing ? 'pause' : 'play', label: tr.playing ? 'Pause' : 'Play', onPress: () =>
```
