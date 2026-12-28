# AppStudio

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-mirror
- **Drawn by:** RailSlotProvider, which reach kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/App.jsx` |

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
