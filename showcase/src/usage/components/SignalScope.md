# SignalScope

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** indicators
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-mirror`
- **Origin:** `kol-mirror/src/components/hall-of-mirrors/ExpressionReference.jsx#L191-L218`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-mirror
- **Drawn by:** EnvelopeGenerator, EnvelopeModeToggle

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/modules/ExpressionModule.jsx` |

## Import

```jsx
import { SignalScope } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/modules/ExpressionModule.jsx`:

```jsx
<SignalScope sample={sample} height="fill" now={transport.now} playing={playing} />
```
