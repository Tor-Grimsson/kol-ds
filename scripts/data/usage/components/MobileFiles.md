# MobileFiles

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/ScreenHome.jsx` |
| 3 | 1 | `kol-monitor/src/pages/MobilePages.jsx` |

## Import

```jsx
import { MobileFiles } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/ScreenHome.jsx`:

```jsx
<MobileFiles
      title={folder ? folder.name : 'Files'}
      onBack={folder ? () => go('#/home/designs') : undefined}
      tabs={[{ value: 'mine', label: 'My files', ...mine }, { value: 'library', label: 'Library', ...library }]}
      value={at.files}
      onChange={(v) => { setQuery(''); go(v === 'library' ? '#/home/library' : '#/home/designs') }}
      end={at.files === 'mine' && <MoreMenu groups={more} />
```

From `kol-monitor/src/pages/MobilePages.jsx`:

```jsx
<MobileFiles value={tab} onChange={(t) => navigate(TABS[t], { replace: true })}
        under={<Input aria-label="Search" placeholder="Search" {...find.bar} />
```
