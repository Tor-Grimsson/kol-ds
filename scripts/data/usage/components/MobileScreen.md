# MobileScreen

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/app/GatePhone.jsx` |

## Import

```jsx
import { MobileScreen } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/app/GatePhone.jsx`:

```jsx
<MobileScreen data-gate-phone={at}>
      <CardGate title={SPACES.find((r) => r.value === at)?.label} name={name} width={wide ? 1101 : 768} doors={[LABS, RANDOMISER, HOME]} />
```
