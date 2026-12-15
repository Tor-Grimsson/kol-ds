# DocumentCapsule

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Workbox
- **Tags:** `family/workbox` `used-by/kol-foundry`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-foundry
- **Drawn by:** PanelsRestore, TopControlsBar

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |

## Import

```jsx
import { DocumentCapsule } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<DocumentCapsule name={project.name} status={saveStatus?.label} statusIcon={saveStatus?.icon} onBack={goHome}
                  menuItems={[{ label: 'Settings', icon: 'gear', onPress: () => setOverlay('settings') }, ...projectMenu.map((m) => (m.icon === 'trash' ? { ...m, onPress: () => setOverlay('trash') } : m))]} />
```
