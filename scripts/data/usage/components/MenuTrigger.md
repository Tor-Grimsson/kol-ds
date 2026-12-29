# MenuTrigger

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/ui/HomeRail.jsx#L128-L141`
- **Real-world usages found:** 6 across 4 files in 2 apps
- **Weighted inbound:** 13★ across 4 edges: 1×4★ · 3×3★
- **Used in:** kol-foundry, kol-website
- **Drawn by:** AccountMenu, ChartHead, DatePicker, DocumentHeader, EditorRightRail, FilledTriggers, HomeRail, Menu, MenuFilter, MenuMore, MenuNavigation, MenuPanel and 5 more, which reach kol-branding, kol-chess, kol-chrome-vcap, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Recap.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |

## Import

```jsx
import { MenuTrigger } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/metric/src/dashboard/Recap.jsx`:

```jsx
<MenuTrigger open={open} chevron {...props}>{who}</MenuTrigger>}
        items={[{ key: 'all', label: 'All sites', checked: !app, current: !app, onClick: () => setApp(null) }, { divider: true }, ...appsOfRows(hosts.data).map((a) => ({ key: a.id, label: a.label, checked: a.id === app?.id, current: a.id === app?.id, onClick: () => setApp(a) }))]} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<MenuTrigger chevron {...props} className="-ml-2" data-project-menu>{project.name}</MenuTrigger>} />
```

From `kol-website/apps/metric/src/dashboard/Recap.jsx`:

```jsx
<MenuTrigger open={open} chevron {...props}>Parts</MenuTrigger>}
        items={PARTS.map(([id, label]) => ({ key: id, label, checked: on(id), onClick: () => toggle(id) }))} />
```

From `kol-website/apps/metric/src/dashboard/Cards.jsx`:

```jsx
<MenuTrigger open={open} iconOnly={mobile ? 'more' : true} aria-label="Break down by" {...props} />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<MenuTrigger open={open} iconOnly={mobile ? 'more' : true} aria-label="Graph settings" {...props} />
```
