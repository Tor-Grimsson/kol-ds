# LedKey

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-mirror`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-mirror
- **Drawn by:** ModuleDither, ModuleFilter, ModuleGenHifi, ModuleGenLofi, ModuleMagneto, ModuleS2V, ModuleWaveshaper, which reach kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/modules/ModuleFrame.jsx` |

## Import

```jsx
import { LedKey } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/modules/ModuleFrame.jsx`:

```jsx
<LedKey icon={icon} iconSize={iconSize} title={title} active={active} onClick={onClick} iconComponent={Icon} />
```
