# PhoneRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr
- **Drawn by:** PhoneCaption, PhoneCard, PhoneChips, PhoneFigures, PhoneFootBar, PhoneHero, PhoneListRow, PhonePress, PhoneScreen, PhoneSection, PhoneStack, PhoneStepper and 7 more, which reach kol-branding, kol-chess, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |

## Import

```jsx
import { PhoneRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<PhoneRail screen="labs"
          head={<LabsPhoneHead layer={layer} />
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<PhoneRail screen="morph"
          head={<>
            {editingStep && <Tap icon="arrow-left" label="Back to Morph" onClick={endEdit} />
```
