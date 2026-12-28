# RackCase

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/RackView.jsx` |
| 3 | 1 | `kol-monitor/src/components/PatchPreview.jsx` |
| 3 | 1 | `kol-monitor/src/rack/RackView.jsx` |

## Import

```jsx
import { RackCase } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-monitor/src/components/PatchPreview.jsx`:

```jsx
<RackCase>
                {rows.map(row => {
                  const sorted = [...(row.modules || [])].sort((a, b) => a.offset - b.offset)
                  return (
                    <RackRow key={row.id} height={row.height}>
                      <div style={{ display: 'flex', width: '100%', height: '100%', gap: 2, alignItems: 'flex-start' }}>
                        {sorted.map(mod => (
                          <PreviewSlot key={mod.id} mod={mod} />
```

From `kol-fxr/src/monitor/rack/RackView.jsx`:

```jsx
<RackCase hp={caseHp}>
      {rows.map((row, rowIdx) => (
        <RackRowContent
          key={row.id}
          row={row}
          rowIdx={rowIdx}
          rows={rows}
          caseHp={caseHp}
          editMode={editMode}
          activeArrowsId={activeArrowsId}
          requestActivate={requestActivate}
          cancelActivate={cancelActivate}
          onSendToWorkbench={onSendToWorkbench}
          onSwapInRow={onSwapInRow}
          onMoveToRow={onMoveToRow}
          onOpenMenu={menu.openAt}
          rowRefs={rowRefs}
        />
```
