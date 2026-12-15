# RailTabs

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges — 1×4★
- **Used in:** kol-foundry
- **Drawn by:** RailActions, RailFoot, RailHint, RailNav, which reach kol-atlas, kol-branding, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |

## Import

```jsx
import { RailTabs } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<RailTabs className="shrink-0" ariaLabel="Base" value={base} onChange={(b) => update((p) => ({ ...p, base: b }))}
          tabs={[{ value: 'sans', label: 'Sans' }, { value: 'serif', label: 'Serif' }, { value: 'blackletter', label: 'Black' }]} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<RailTabs className="shrink-0" ariaLabel="Settings" value={settingsTab} onChange={setSettingsTab}
            tabs={[{ value: 'project', label: 'Project' }, { value: 'view', label: 'View' }, { value: 'metrics', label: 'Metrics' }, { value: 'motion', label: 'Motion' }]} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<RailTabs className="shrink-0" ariaLabel="Properties" value={propTab} onChange={setPropTab} tabs={[{ value: 'design', label: 'Design' }, { value: 'animate', label: 'Animate' }]} />
```
