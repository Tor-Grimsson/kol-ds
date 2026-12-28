# @kolkrabbi/kol-search

The KOL search engine. Plain ESM, no React, no DOM, no dependencies. Engine tier (ARCHITECTURE §3):
the UI (an overlay, chips, a results page) lives in the UI packages and calls this.

```js
import { createIndex, search } from '@kolkrabbi/kol-search'

const index = createIndex(items)                    // items: { id, title, kind?, space?, category?, tags?, headings?, keywords?, description?, body?, date? }
const { results, facets, query, total } = search(index, 'atom tag:pattern/input -legacy', { scope: { space: 'components' } })
results[0].reasons   // [{ term, field, step, weight, hit? }]: why it ranked there
facets.category      // [{ value, count, selected }]
query.tokens         // how the box was read, for chips
```

## An app's search

`createSearch` describes everything an app can search, once. Every surface asks it; kol-component's `useSearch` wires it to React.

```js
import { createSearch, dateFilter } from '@kolkrabbi/kol-search'

const model = createSearch({
  given: 'Most recent',
  types: [{ id: 'files', label: 'Files', icon: 'file', items }],
  filters: [{ id: 'in', label: 'In', all: 'All folders', hint: 'Filter by folder', field: 'folder' }, dateFilter()],
  sorts: [{ id: 'title', label: 'Title', by: (a, b) => a.title.localeCompare(b.title) }],
  scopes: [{ id: 'work', label: 'Work', test: (item) => item.folder === 'Work' }],
})
model.run({ q: 'harbour in:work' })   // { state, tabs, tab, results, sort, scope, total }
model.top({ q: 'harbour' }, 5)        // the best matches over every type
```

`readAddress` and `writeAddress` turn the state into an address and back. `q`, `type`, `sort`, `dir`, `scope` and `view` are
taken; a filter cannot be called one of them.

## The query language

| write | means |
|---|---|
| `button` | a text term: every term must match somewhere |
| `"exact phrase"` | a text term, never read as a filter |
| `-legacy` | must NOT match |
| `tag:layout`, `#layout` | tag filter |
| `kind:doc`, `is:doc` | kind filter |
| `space:docs`, `in:docs` | space filter |
| `category:atoms`, `cat:atoms` | category filter |
| `-tag:draft` | exclude a facet value |
| `after:2026-09-01`, `before:…` | date bounds on `item.date` |
| `rating:>1800`, `>=1800`, `<1800`, `<=1800` | a comparison with a number or a date, on any prefix |
| `rating:1800..2000` | from one to the other, both in |
| `atom` | **smart term**: a bare word naming a facet value (singular or plural) becomes that filter |

Filters are AND across fields, OR within one field.

A prefix starts with a letter and may hold letters, digits, `-` and `_` (`opponent_rating:`). Comparisons come back beside the
filters, every one of them must hold, and a quoted one is a plain value (`tag:">5"`):

```js
parseQuery('opponent_rating:>1800', index).compare       // { opponent_rating: [{ op: '>', value: '1800', negate: false }] }
parseQuery('opponent_rating:1800..2000', index).compare  // { opponent_rating: [{ op: '..', value: '1800', to: '2000', negate: false }] }
compares(1900, { op: '>', value: '1800' })               // true
```

Their tokens stay `kind: 'filter'` with the text as `value`, and carry the comparison as `compare`.

## Ranking

A term scores the best field it hits: title exact 100, title prefix 60, title word start 40
(camelCase splits: `Anatomy` in `ColorAnatomy`), title contains 25, tag exact 30, tag contains 12,
heading 15, keyword 10, description 8, body 3. Ties sort by title. `WEIGHTS` is exported.

## Options

`createIndex(items, { facets, smart, aliases })`: `facets` (default `space · kind · category · tags`)
are counted; `smart` (default `category · kind · space`) feed smart terms, earlier wins a clash;
`aliases` maps extra words to `{ field, value }`.

`search(index, words, { filters, given })`: `filters` is `{ field: [values] }`, `given` keeps the items' own order while no word is typed.

Tried in `apps/layouts` at `/tools/search`; the extreme cases are there at `/app/search`.
