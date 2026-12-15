# DividerLabel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr
- **Drawn by:** PopoverTypeSettings, WindowLineSwell

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |

## Import

```jsx
import { DividerLabel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<DividerLabel>{fxHeading(r)}</DividerLabel>}
                <RailEffectRow rowRef={openFx?.key === r.key ? fxRowRef : undefined} icon={r.icon} label={r.label} on={r.on} lit={open === `fx:${r.key}`}
                  onOpen={() => openShared(r)}
                  onEye={() => eyeAll(r)} onRemove={() => { if (open === `fx:${r.key}`) setOpen(null); removeAll(r) }} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<DividerLabel>{fxHeading(r)}</DividerLabel>}
                <RailEffectRow
                  rowRef={openFx?.key === r.key ? fxRowRef : undefined}
                  icon={r.icon}
                  label={r.label}
                  on={r.on}
                  lit={open === `fx:${r.key}`}
                  onOpen={() => openRow(r)}
                  onEye={() => fxEye(r)}
                  onRemove={() => { if (open === `fx:${r.key}`) close(); fxRemove(r) }}
                  onMenu={r.kind === 'content' && r.type === 'tune' ? (e) => { tuneMenuAt.current = pointAnchor(e.clientX, e.clientY); tuneMenuRow.current = r.key; setOpen('tune-row') } : undefined}
                />
```
