# ModalDialog

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry` `used-by/kol-website`
- **Real-world usages found:** 4 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-foundry, kol-website
- **Drawn by:** CollectionTable, DatabasePeek, DatabaseWindow, DeckSections, FontWindow, HubSettingsRail, MediaPicker, ModalProvider, ModalRollScopes, StepPicker, TemplateWindow, WindowBaking and 7 more, which reach kol-chess, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/DatesDialog.jsx` |

## Import

```jsx
import { ModalDialog } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/DatesDialog.jsx`:

```jsx
<ModalDialog open={open} onClose={onClose} title={title} width={420}>
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={!!confirm} onClose={() => setConfirm(null)} title={`Draw ${confirm?.ch ?? ''} by its outline?`} width={420}
        footer={<ButtonGroup align="right" className="w-full"><Button onClick={() => setConfirm(null)}>Cancel</Button><Button variant="accent" onClick={toNode} data-confirm>Draw the outline</Button></ButtonGroup>}>
        <p className="kol-app-label px-4 pb-4 text-oq-64" data-confirm-node>The outline is frozen: the parameters stop moving this letter. {confirm?.cur ? 'Your knot edits are kept. Reset to spline brings them back.' : 'Reset to generated brings it back.'}</p>
      </ModalDialog>
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={overlay === 'trash'} onClose={() => setOverlay(null)} title={`Move ${project.name} to trash?`} width={420}
        footer={<ButtonGroup align="right" className="w-full"><Button onClick={() => setOverlay(null)}>Cancel</Button><Button variant="accent" onClick={() => projectMenu.find((m) => m.icon === 'trash').onPress()} data-trash>Move to trash</Button></ButtonGroup>}>
        <p className="kol-app-label px-4 pb-4 text-oq-64" data-confirm-trash>It leaves Recent and Projects. Restore it from Trash at any time.</p>
      </ModalDialog>
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<ModalDialog open={!!g} onClose={onClose} title={g ? `Filter by ${g.label}` : ''}>
      {g && (
        <form className="flex flex-col gap-4 p-5"
          onSubmit={(e) => { e.preventDefault(); onApply(rows.map((r, i) => ({ ...r, value: String(valueOf(r, i)).trim() })).filter((r) => r.value)) }}>
          {rows.map((r, i) => (
            <div key={r.key} className="flex flex-col gap-2">
              <span className="kol-helper-12 text-fg-64">{FILTER_LABEL[r.key]}</span>
              <div className="flex gap-2">
                <MenuDropdown size="xs" variant="outline" ariaLabel="Operator" options={OPS} value={r.op} onChange={(op) => set(i, { op })} />
```
