# InputGroup

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr
- **Drawn by:** ColorInputRow, FieldPair, KineticPanel, PickerColor, PickerFill, RailAct, RailAlignment, RailAppearance, RailDim, RailHeadSplit, RailHeaderActions, RailLayout and 6 more, which reach kol-branding, kol-chess, kol-foundry, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/shell/properties/parts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/DropdownStepper.jsx` |

## Import

```jsx
import { InputGroup } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/parts.jsx`:

```jsx
<InputGroup size="xs" className="w-full">
          <Input size="xs" prefix={lead} value={value} onCommit={commitNumber(onCommit)} className="w-full" scrub {...rest} />
```

From `kol-fxr/src/editor/ui/DropdownStepper.jsx`:

```jsx
<InputGroup size={size} className={className}>
      <Button variant={side} size={size} iconOnly="chevron-left" aria-label={prevLabel} onClick={() => onStep?.(-1)} />
```
