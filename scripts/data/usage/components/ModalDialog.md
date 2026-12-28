# ModalDialog

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-website`
- **Real-world usages found:** 7 across 4 files in 3 apps
- **Weighted inbound:** 13★ across 4 edges: 1×4★ · 3×3★
- **Used in:** kol-chess, kol-foundry, kol-website
- **Drawn by:** CollectionTable, DatabasePeek, DatabaseWindow, DeckSections, FontWindow, HubSettingsRail, MediaPicker, ModalProvider, ModalRollScopes, StepPicker, TemplateWindow, WindowBaking and 7 more, which reach kol-branding, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-chess/src/stats/StatsScope.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/DatesDialog.jsx` |

## Import

```jsx
import { ModalDialog } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/stats/StatsScope.jsx`:

```jsx
<ModalDialog open={open} onClose={close} title="Time class">{list}</ModalDialog>
    </>
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ModalDialog open={overlay === 'settings'} onClose={() => setOverlay(null)} title="Settings" variant="float" width={720}>
        <div className="flex h-[480px] flex-col gap-4" data-settings>
          <RailTabs className="shrink-0" ariaLabel="Settings" value={settingsTab} onChange={setSettingsTab}
            tabs={[{ value: 'project', label: 'Project' }, { value: 'view', label: 'View' }, { value: 'metrics', label: 'Metrics' }, { value: 'motion', label: 'Motion' }]} />
```

From `kol-website/apps/metric/src/dashboard/DatesDialog.jsx`:

```jsx
<ModalDialog open={open} onClose={onClose} title={title} width={420}>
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
