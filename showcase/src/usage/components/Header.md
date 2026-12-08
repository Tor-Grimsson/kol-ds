# Header

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 7 across 7 files in 3 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-atlas, kol-branding, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/manual/src/App.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/App.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/manual/App.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextHome.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNext.jsx` |

## Import

```jsx
import { Header } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/website/src/site/App.jsx`:

```jsx
<Header home={url('/')} items={NAV} current={current} list={list} rows={rows} actions={list
        ? rows
        : <><Language action />
```

From `kol-branding/apps/brand/src/manual/App.jsx`:

```jsx
<Header onMenu={() => setMenu((m) => !m)} menuOpen={menu} />
```

From `kol-website/apps/web/src/components/sections/foundry/FoundryNextHome.jsx`:

```jsx
<Header theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
```

From `kol-atlas/apps/workspace/src/App.jsx`:

```jsx
<Header title="Client: ATLAS" onHome={() => select(HOME)} />
```

From `kol-branding/apps/workspace/src/App.jsx`:

```jsx
<Header title="Workspace" onHome={() => select(visible[0].id)} />
```
