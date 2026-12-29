# MobileHome

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-fxr, kol-monitor
- **Drawn by:** HomePhone, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenMirror, ScreenSearch

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/ScreenHome.jsx` |
| 3 | 1 | `kol-monitor/src/pages/MobilePages.jsx` |

## Import

```jsx
import { MobileHome } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/ScreenHome.jsx`:

```jsx
<MobileHome title="Patches" user={user} onAvatar={onAvatar} data-screen="home" sections={[{
      title: 'Files', count: patches.length || undefined, files: patches, onOpen: open,
      presses: patches.length ? [{ label: 'Download for Monitor', icon: 'download', accent: true, onClick: () => verbs.toMonitor(patches) }] : [],
    }]} />
```

From `kol-monitor/src/pages/MobilePages.jsx`:

```jsx
<MobileHome user={signedIn ? { name: 'Monitor' } : undefined} onAvatar={signedIn ? () => frame.openSettings() : sign.open}
        sections={[
          { title: 'Start', presses: home.actions.filter((a) => a.id !== 'import') },
          { title: 'Recents', files: newestFirst(home.files).slice(0, RECENT_FILES).map((f) => rowOf(f, f.fileType)), onOpen: (r) => open(r.file), menu: (r) => verbs.menu(r.file, { open }) },
        ]} />
```
