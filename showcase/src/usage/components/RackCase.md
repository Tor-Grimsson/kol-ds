# RackCase

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/RackView.jsx` |

## Import

```jsx
import { RackCase } from '@kolkrabbi/kol-hardware'
```

## Real usage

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
