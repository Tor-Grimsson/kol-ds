# RailModules

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 5 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/rack/VideoModulo.jsx` |
| 3 | 1 | `kol-monitor/src/field/FieldPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/CreatePage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-monitor/src/rack/VideoModulo.jsx` |

## Import

```jsx
import { RailModules } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/monitor/rack/VideoModulo.jsx`:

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
