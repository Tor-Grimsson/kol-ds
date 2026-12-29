# TypeScreenChrome

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Type lab
- **Tags:** `family/type-lab` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |

## Import

```jsx
import { TypeScreenChrome } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/TypeScreen.jsx`:

```jsx
<TypeScreenChrome
      projectName={project.name} onRename={(text) => { const n = text.trim(); if (n) update((p) => ({ ...p, name: n })) }} projectMenuOpen={fileOpen} onProjectMenu={() => setFileOpen((o) => !o)} projectMenuRef={fileAt}
      place={failed || !saved ? 'Not saved' : folderOf(placeOf(project.id)).name}
      left={left} onLeft={setLeft} right={right}
      leftBar={inFont
        ? <FontBar list={glyphs} pick={barPick} onPick={setBarPick} search={barSearch} onSearch={setBarSearch}
          glyph={glyphs.find((g) => g.char === fontSel)} nums={fontNums} label={labels[fontSel]} onLabel={(k) => fontSel && setLabel(fontSel, k)} />
```
