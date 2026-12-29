# BrowserTopBar

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 9 across 7 files in 4 apps
- **Weighted inbound:** 21★ across 7 edges: 7×3★
- **Used in:** kol-chess, kol-foundry, kol-fxr, kol-monitor
- **Drawn by:** DocsArticle, which reach kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 2 | `kol-monitor/src/pages/HomePage.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-chess/src/screens/Home.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-monitor/src/pages/LibraryPage.jsx` |

## Import

```jsx
import { BrowserTopBar } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<BrowserTopBar crumbs={['typelab', TITLE[section]]} actions={(
      <Menu align="end" minWidth={220} items={createItems} trigger={({ props }) => (
        <Button variant="accent" size="md" iconLeft="plus" iconRight="chevron-down" {...props} data-create>Create</Button>
      )} />
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<BrowserTopBar
          /* plan 93 2.2 (his pictures 08 and 09): the arrows on every place; a folder's bar names where it lies (Home),
             its own name large under it; a list over the files (Recents) names itself in the bar */
          nav={{ back: trail.at >
```

From `kol-monitor/src/pages/HomePage.jsx`:

```jsx
<BrowserTopBar nav={nav(navigate)} crumbs={[view === 'recent' ? 'Recents' : 'Saved']}
          actions={home.actions.map((a) => <Button key={a.id} size="md" radius="full" onClick={a.onClick} data-create-pill={a.id}>{a.label}</Button>)} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<BrowserTopBar
          nav={{ back: window.history.state?.idx > 0 ? () => navigate(-1) : undefined, forward: () => navigate(1) }}
          crumbs={[find.state.q ? 'Search results' : 'Games']}
          actions={(
            <>
              <Button size="md" radius="full" iconLeft="plus" onClick={() => navigate(frame.path('play'), { state: { act: 'new', at: Date.now() } })} data-create-pill="new">New game</Button>
              <Button size="md" radius="full" iconLeft="edit" onClick={() => navigate(frame.path('analysis'), { state: { act: 'paste', at: Date.now() } })} data-create-pill="paste">Paste game</Button>
            </>
```

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<BrowserTopBar
        crumbs={['Library', ...(slug != null ? [file?.name ?? 'File not found'] : [])]}
      />
```
