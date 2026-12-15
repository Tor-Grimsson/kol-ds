# Table

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-hq` `used-by/kol-mirror` `used-by/kol-website`
- **Real-world usages found:** 37 across 31 files in 7 apps
- **Weighted inbound:** 94★ across 31 edges — 1×4★ · 30×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-fxr, kol-hq, kol-mirror, kol-website
- **Drawn by:** CatalogSearch, CategoryPage, CollectionTable, DashTableCard, DocFigure, DocHeader, DocSection, DocTable, DocumentIndex, DocumentationReader, GameArchiveTable, MarkdownBody and 4 more

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 2 | `kol-branding/apps/lab/src/pages/c1-color.jsx` |
| 3 | 2 | `kol-branding/apps/lab/src/pages/t1-type.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/LayoutText.jsx` |
| 3 | 2 | `kol-website/apps/record/src/pages/Bucket.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/docs/blocks/Blocks.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Sheet.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/graphics/TypeScale.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/sections/App.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/pages/n1-names.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/pages/ot-d.jsx` |
| … | | _19 more_ |

## Import

```jsx
import { Table } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/lab/src/pages/n1-names.jsx`:

```jsx
<Table key={t.id} variant="simple" width="column" caption={t.caption}
          columns={t.columns.map((c, i) => ({ accessor: String(i), header: c, wrap: true }))}
          rows={t.rows.map((r, j) => ({ id: j, ...Object.fromEntries(r.map((v, i) => [String(i), v])) }))} />
```

From `kol-chess/src/database/QueryConsole.jsx`:

```jsx
<Table
          width="column"
          columns={result.columns.map((c, i) =>
```

From `kol-hq/apps/site/src/card-blocks.jsx`:

```jsx
<Table
          variant="simple"
          columns={block.headers.map((header, i) => ({ accessor: `c${i}`, header, className: i === 0 ? 'kol-doc-table-token' : 'kol-doc-table-copy' }))}
          rows={block.rows.map((row, r) => ({ id: r, ...Object.fromEntries(row.map((c, i) => [`c${i}`, cell(c, `${key}-${r}-${i}`)])) }))}
          className="kol-doc-table"
        />
```

From `kol-website/apps/record/src/components/DashboardLinks.jsx`:

```jsx
<Table
            key={s.title}
            width="column"
            variant="simple"
            rows={s.items}
            columns={[
              { header: s.title, accessor: 'label', sortable: true, render: (it) => <a href={it.url} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">{it.label}</a> },
              { header: '', accessor: 'sub', wrap: true },
            ]}
          />
```

From `kol-atlas/apps/workspace/src/components/Sheet.jsx`:

```jsx
<Table variant="simple" width="column" className="overscroll-x-contain" columns={columns} rows={body} lastRule={!!rows.at(-1)?.total} />
```
