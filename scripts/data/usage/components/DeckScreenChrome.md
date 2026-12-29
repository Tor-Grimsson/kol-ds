# DeckScreenChrome

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |

## Import

```jsx
import { DeckScreenChrome } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<DeckScreenChrome
      name={deck.name} onRename={(text) => { const n = text.trim(); if (n) setDeck((d) => ({ ...d, name: n })) }} failed={failed} savedAgo={saved ? ago(saved) : null}
      projectMenuRef={fileAt} projectMenuOpen={fileOpen} onProjectMenu={() => setFileOpen((o) => !o)}
      view={view} onView={setView} left={left} right={right} tool={tool} onTool={setTool}
      panel={panel} onPanel={setPanel} panelContent={<RailDeckInserts which={panel} onPlace={(item) => place(item)} />
```
