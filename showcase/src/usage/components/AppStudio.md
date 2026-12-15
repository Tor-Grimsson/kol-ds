# AppStudio

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-mirror, kol-monitor
- **Drawn by:** RailSlotProvider, which reach kol-atlas, kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/App.jsx` |
| 3 | 1 | `kol-monitor/src/App.jsx` |

## Import

```jsx
import { AppStudio } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-mirror/src/App.jsx`:

```jsx
<AppStudio
        app={APP}
        currentPath={location.pathname}
        onNavigate={navigate}
        iconComponent={DSIcon}
        shortcuts={KEYBOARD_SHORTCUTS}
        walkthrough={walkthrough}
        home={home}
        library={{
          children: (
            <Routes>
              <Route path="/library" element={<LibrarySheet />
```

From `kol-monitor/src/App.jsx`:

```jsx
<AppStudio
          key={session ? 'signed-in' : 'signed-out'}
          app={APP}
          currentPath={location.pathname}
          onNavigate={navigate}
          shortcuts={SHORTCUT_SECTIONS}
          walkthrough={walkthrough}
          home={{ ...home, backReveal: 'flip-card', flipped, backHover: hoverFlip }}
          library={{
            children: (
              <Routes>
                <Route path="/library" element={<LibraryPage flipped={flipped} backHover={hoverFlip} />
```
