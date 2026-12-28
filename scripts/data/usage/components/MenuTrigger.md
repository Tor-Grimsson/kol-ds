# MenuTrigger

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/ui/HomeRail.jsx#L128-L141`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-website
- **Drawn by:** AccountMenu, DatePicker, DocumentHeader, EditorRightRail, HomeRail, Menu, MenuFilter, MenuMore, MenuNavigation, MenuPanel, PopoverEffect, PresentFrame and 3 more, which reach kol-branding, kol-chess, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Recap.jsx` |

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

From `kol-website/apps/metric/src/dashboard/Recap.jsx`:

```jsx
<MenuTrigger open={open} chevron {...props}>Parts</MenuTrigger>}
              items={PARTS.map(([id, label]) => ({ key: id, label, checked: on(id), onClick: () => toggle(id) }))} />
```

From `kol-website/apps/metric/src/dashboard/Recap.jsx`:

```jsx
<MenuTrigger open={open} iconComponent={<CalendarIcon />
```
