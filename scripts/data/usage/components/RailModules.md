# RailModules

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/field/FieldPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/CreatePage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/VideoModulo.jsx` |

## Import

```jsx
import { RailModules } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-monitor/src/field/FieldPage.jsx`:

```jsx
<RailModules
          side={rack.side}
          modules={rack.workbench}
          rows={rack.rows}
          caseHp={rack.caseHp}
          onSetCaseHp={rack.setCaseHp}
          onAddModule={rack.addModule}
          onReturn={rack.returnFromWorkbench}
          onPark={rack.sendToWorkbench}
          onDelete={deleteModule}
          onAddRow={rack.addRow}
          onRemoveRow={rack.removeRow}
          onSetRowHeight={rack.setRowHeight}
        />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<RailModules
            modules={rack.workbench}
            rows={rack.rows}
            caseHp={rack.caseHp}
            onSetCaseHp={rack.setCaseHp}
            onAddModule={rack.addModule}
            onReturn={rack.returnFromWorkbench}
            onPark={rack.sendToWorkbench}
            onDelete={deleteModule}
            onAddRow={rack.addRow}
            onRemoveRow={rack.removeRow}
            onSetRowHeight={rack.setRowHeight}
          />
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<RailModules
            side={rack.side}
            draggable
            modules={rack.workbench}
            rows={rows}
            caseHp={rack.caseHp}
            onSetCaseHp={rack.setCaseHp}
            onAddModule={rack.addModule}
            onReturn={rack.returnFromWorkbench}
            onPark={rack.sendToWorkbench}
            onDelete={deleteModule}
            onAddRow={rack.addRow}
            onRemoveRow={rack.removeRow}
            onSetRowHeight={rack.setRowHeight}
          />
```
