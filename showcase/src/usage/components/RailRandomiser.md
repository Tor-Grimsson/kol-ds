# RailRandomiser

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Randomiser.jsx` |

## Import

```jsx
import { RailRandomiser } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/pages/Randomiser.jsx`:

```jsx
<RailRandomiser
          layer={active}
          onSwitchCategory={switchCategory}
          onInsert={() => { restart(); startInsert() }}
          onRestart={restart}
          aspectValue={stageFit === 'cover' ? 'fill' : aspect}
          openEffects={fxFlow && !pickerOpen}
          onAspect={setStageAspect}
          rail={!sheet}
          onRail={setRailShown}
          onSheet={setSheetH}
        />
```
