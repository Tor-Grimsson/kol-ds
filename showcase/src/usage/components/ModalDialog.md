# ModalDialog

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry`
- **Real-world usages found:** 4 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges — 1×4★
- **Used in:** kol-foundry
- **Drawn by:** DeckSections, Dialog, FontWindow, HubSettingsRail, MediaPicker, ModalProvider, ModalRollScopes, StepPicker, TemplateWindow, WindowBaking, WindowBatchExport, WindowFrame and 4 more, which reach kol-atlas, kol-branding, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |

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

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={overlay === 'shortcuts'} onClose={() => setOverlay(null)} title="Shortcuts" variant="float" width={480}>
        <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 kol-mono-10" data-shortcuts>
          {SHORTCUTS.map(([k, what]) => <div key={k} className="contents"><span className="text-fg-96">{k}</span><span className="text-fg-64">{what}</span></div>)}
        </div>
      </ModalDialog>
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={overlay === 'trash'} onClose={() =>
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={!!confirm} onClose={() =>
```
