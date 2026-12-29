# AppLanding

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chrome-vcap` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-chrome-vcap, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chrome-vcap/web/src/App.jsx` |
| 3 | 1 | `kol-fxr/src/landing/Landing.jsx` |

## Import

```jsx
import { AppLanding } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chrome-vcap/web/src/App.jsx`:

```jsx
<AppLanding
      name="vcap"
      mark={<img src="/touch-icons/icon-192.png" alt="" width="32" height="32" className="shrink-0 rounded-[var(--kol-radius-4)]" />
```

From `kol-fxr/src/landing/Landing.jsx`:

```jsx
<AppLanding variant="stage" {...LANDING.page} mark={mark} stage={<Piece />
```
