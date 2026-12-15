# StudioCreateAction

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 6 across 2 files in 2 apps
- **Weighted inbound:** 8★ across 2 edges — 2×4★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-mirror/src/pages/CreatePage.jsx` |
| 4 | 3 | `kol-monitor/src/pages/CreatePage.jsx` |

## Import

```jsx
import { StudioCreateAction } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-mirror/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="flip-vertical" label="Patch table" pressed={patchTable} onClick={() => channels.length && setPatchTable((v) => !v)} />
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="row" label="Rows" pressed={rowsOpen} onClick={() => setRowsOpen((v) => !v)} />
```

From `kol-mirror/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="grid" label="Case preview" pressed={showCase} onClick={() => setShowCase((v) => !v)} />
```

From `kol-mirror/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="x" label="Clear the mixer" onClick={clear} />
```

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<StudioCreateAction icon="panel-left" label="HP" pressed={hpOpen} onClick={() => setHpOpen((v) => !v)} />
```
