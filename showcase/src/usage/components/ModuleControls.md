# ModuleControls

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-monitor
- **Drawn by:** ModuleMult, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/modules/math/MultModule.jsx` |

## Import

```jsx
import { ModuleControls } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/modules/math/MultModule.jsx`:

```jsx
<ModuleControls>
          <JackSocket type="in" port="in1" moduleId={id} active={in1Connected} signalRef={in1Ref} />
```
