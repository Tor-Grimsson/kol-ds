# PhoneRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor
- **Drawn by:** PhoneCaption, PhoneCard, PhoneChips, PhoneFigures, PhoneFootBar, PhoneHero, PhoneListRow, PhonePress, PhoneScreen, PhoneSection, PhoneStack, PhoneStepper and 7 more, which reach kol-branding, kol-chess, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/WorkScreen.jsx` |

## Import

```jsx
import { PhoneRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Labs.jsx`:

```jsx
<PhoneRail screen="labs" top={topRef}
          head={layer && <LabsPhoneHead layer={layer} />
```

From `kol-monitor/src/chassis/WorkScreen.jsx`:

```jsx
<PhoneRail label={label} rest={rest} top={top} onRest={(r) =>
```

From `kol-fxr/src/editor/pages/Morph.jsx`:

```jsx
<PhoneRail screen="morph" top={topRef}
          head={steps.length > 0 && <PhoneHead>
            {editingStep && <PhoneButton icon="arrow-left" label="Back to Morph" onClick={endEdit} />
```
