# PhoneHoldButton

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/phone/PhoneParts.jsx` |

## Import

```jsx
import { PhoneHoldButton } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/phone/PhoneParts.jsx`:

```jsx
<PhoneHoldButton label="Roll" icon="dices" rows={getPhoneRoll().map((r, i) => ({ label: r.label, run: () => getPhoneRoll()?.[i]?.run() }))} />
```
