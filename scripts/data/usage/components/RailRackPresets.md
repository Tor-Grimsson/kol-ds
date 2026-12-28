# RailRackPresets

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** none
- **Tags:** `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-monitor
- **Drawn by:** RailRack, RailRackView, which reach kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/chassis/Rails.jsx` |

## Import

```jsx
import { RailRackPresets } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/chassis/Rails.jsx`:

```jsx
<RailRackPresets rack={rack} routing={routing} current={current} onPick={onPick} presets={patches} library={library}
        onRemoveSaved={removeFromLibrary} onExport={onExport} onImport={onImport} />
```
