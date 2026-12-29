# CatalogGrid

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-foundry`
- **Origin:** `kol-fxr/src/editor/layout/CatalogGrid.jsx`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-foundry
- **Drawn by:** CatalogPage, CatalogSearch, StudioCreate, StudioCreateAction, which reach kol-branding, kol-chess, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |

## Import

```jsx
import { CatalogGrid } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<CatalogGrid browser>
      {shown.map((p) => (
        <ContentCard key={p.id} file={p} meta={section === 'trash' ? 'In trash, open to restore' : agoShort(p.updated)} onSelect={open} onOpen={open}
          media={<Specimen data-project={p.id} text={specimenText(p)} params={p.params} locks={p.locks} overrides={p.overrides} className="h-25 max-w-67.5 text-oq-96" data-card-specimen={specimenText(p)} />
```
