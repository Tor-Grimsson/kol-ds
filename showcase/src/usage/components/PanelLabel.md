# PanelLabel

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** panel
- **Real-world usages found:** 12 across 8 files in 2 apps
- **Weighted inbound:** 24★ across 8 edges — 8×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/monitor/modules/generators/GenHifiModule.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/generators/GenLofiModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/GenHifiModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/GenLofiModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/generators/DitherModule.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/math/MagnetoModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/generators/DitherModule.jsx` |
| 3 | 1 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |

## Import

```jsx
import { PanelLabel } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/generators/DitherModule.jsx`:

```jsx
<PanelLabel key={item.value} label={item.text}>
                <IconButton icon={item.icon} title={item.value} active={mode === item.value} onClick={() => onModeChange(item.value)} />
```

From `kol-monitor/src/modules/generators/GenHifiModule.jsx`:

```jsx
<PanelLabel label={item.text}>
                <IconButton icon={item.icon} title={item.value} active={mode === item.value} onClick={() => onModeChange(item.value)} />
```

From `kol-fxr/src/monitor/modules/generators/GenHifiModule.jsx`:

```jsx
<PanelLabel key={item.value} label={item.text}>
                <IconButton icon={item.icon} title={item.value} active={isColor ? colorSub === item.value : subType === item.value} onClick={() => isColor ? onColorSubChange(item.value) : onSubTypeChange(item.value)} />
```

From `kol-fxr/src/monitor/modules/generators/GenLofiModule.jsx`:

```jsx
<PanelLabel key={item.value} label={item.text}>
              <IconButton icon={item.icon} title={item.value} active={tab === item.value} onClick={() => onTabChange(item.value)} />
```

From `kol-fxr/src/monitor/modules/generators/GenLofiModule.jsx`:

```jsx
<PanelLabel key={item.value} label={item.text}>
                <IconButton icon={item.icon} title={item.value} active={activeSub === item.value} onClick={() => onSubChange(item.value)} />
```
