# ModalDialog

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 15 across 13 files in 2 apps
- **Weighted inbound:** 39★ across 13 edges — 13×3★
- **Used in:** kol-foundry, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 2 | `kol-fxr/src/editor/app/WindowSignIn.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckSections.jsx` |
| 3 | 1 | `kol-fxr/src/editor/files/Autosave.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/ModalRollScopes.jsx` |
| 3 | 1 | `kol-fxr/src/editor/morphScreen/StepPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowBaking.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowBatchExport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSaveAs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSettings.jsx` |
| … | | _1 more_ |

## Import

```jsx
import { ModalDialog } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={overlay === 'settings'} onClose={() => setOverlay(null)} title="Settings" variant="float" width={720}>
        <div className="flex h-[480px] flex-col gap-4" data-settings>
          <RailTabs className="shrink-0" ariaLabel="Settings" value={settingsTab} onChange={setSettingsTab}
            tabs={[{ value: 'project', label: 'Project' }, { value: 'view', label: 'View' }, { value: 'metrics', label: 'Metrics' }, { value: 'motion', label: 'Motion' }]} />
```

From `kol-fxr/src/editor/app/WindowSignIn.jsx`:

```jsx
<ModalDialog variant="kolbox" open movable="sign-in" onClose={onClose} title="Sign in"
        footer={<><span className="flex-1" />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={overlay === 'shortcuts'} onClose={() => setOverlay(null)} title="Shortcuts" variant="float" width={480}>
        <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 kol-mono-10" data-shortcuts>
          {SHORTCUTS.map(([k, what]) => <div key={k} className="contents"><span className="text-fg-96">{k}</span><span className="text-fg-64">{what}</span></div>)}
        </div>
      </ModalDialog>
```

From `kol-fxr/src/editor/app/WindowSignIn.jsx`:

```jsx
<ModalDialog variant="kolbox" open movable="sign-in" onClose={onClose} title={s.title}
      footer={(
        <>
          <span className="flex-1" />
```

From `kol-fxr/src/editor/files/Autosave.jsx`:

```jsx
<ModalDialog variant="kolbox" open movable="versions" onClose={onClose} title="Version history"
      footer={<><span className="flex-1" />
```
