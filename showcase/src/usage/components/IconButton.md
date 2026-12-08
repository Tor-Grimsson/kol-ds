# IconButton

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** switches
- **Real-world usages found:** 30 across 15 files in 4 apps
- **Weighted inbound:** 47★ across 15 edges — 2×4★ · 13×3★
- **Used in:** kol-foundry, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-fxr/src/monitor/modules/math/MagnetoModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/math/MagnetoModule.jsx` |
| 3 | 2 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/account/account-manage-sub-users.components.jsx` |
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/account/account-manage-sub-users.components.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/generators/DitherModule.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/generators/GenHifiModule.jsx` |
| 3 | 2 | `kol-fxr/src/monitor/modules/generators/GenLofiModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/DitherModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/GenHifiModule.jsx` |
| 3 | 2 | `kol-monitor/src/modules/generators/GenLofiModule.jsx` |
| 3 | 2 | `kol-monitor/src/pages/dev/ControlsAbPage.jsx` |
| 3 | 1 | `kol-fxr/src/monitor/modules/parametric/IconSelect.jsx` |
| … | | _3 more_ |

## Import

```jsx
import { IconButton } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/generators/DitherModule.jsx`:

```jsx
<IconButton
                  key={item.value}
                  icon={item.icon}
                  title={item.value}
                  active={asciiSet.includes(item.value)}
                  onClick={() => {
                    const has = asciiSet.includes(item.value)
                    onAsciiSetChange(has ? asciiSet.filter(c => c !== item.value) : [...asciiSet, item.value])
                  }}
                />
```

From `kol-monitor/src/modules/parametric/IconSelect.jsx`:

```jsx
<IconButton
          key={item.value}
          icon={item.icon}
          title={item.label || item.value}
          active={value === item.value}
          onClick={() => onChange(item.value)}
        />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/account/account-manage-sub-users.components.jsx`:

```jsx
<IconButton name="delete" onClick={this.handleRemoveButton} />
```

From `kol-mirror/src/components/hall-of-mirrors/modules/ModuleFrame.jsx`:

```jsx
<IconButton icon={icon} iconSize={iconSize} title={title} active={active} onClick={onClick} iconComponent={Icon} />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/account/account-manage-sub-users.components.jsx`:

```jsx
<IconButton name="delete" onClick={this.cancelUserCreation} />
```
