# @kolkrabbi/kol-search

## 0.6.0: 2026-12-27

- A filter's value may be a comparison: `rating:>1800`, `>=`, `<`, `<=` and `rating:1800..2000`, with numbers and dates. `parseQuery` hands it back in `compare`, beside `filters`; `search` applies it, and `compares(value, comparison)` answers one for a caller that keeps its own rows.
- A prefix may hold an underscore or a digit after its first letter: `opponent_rating:`.

## 0.5.0: 2026-12-15

- **`createSearch`**: an app's search described once (`types`, `filters`, `sorts`, `scopes`, `given`), with what every surface asks of it: `run`, `top`, `values`, `available`, `marks`, `readings` (plan-2026-12-15-one-search). kol-component's `useSearch` wires it.
- `readAddress` and `writeAddress`: the whole search in an address and back. `dateFilter`: past week, month or year.
- A filter typed in the field (`in:work`, `type:files`, `#tag`) becomes the same filter a press makes.
- `search` takes `filters` and `given`, which keeps the items' own order while no word is typed. Titles sort with their numbers read as numbers.

## 0.4.1: 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.4.0: 2026-12-08

- **BREAKING: a reason's `rung` field is `step`** (`{ term, field, step, weight }`): which step of the match ladder a hit landed on. Same values.

- `highlightRanges` returns indexes into the text as given: a text whose folding changes its length (`…`, accented letters) no longer puts the highlight a few letters off.

## 0.3.0: 2026-10-02

- **`indexGraph(items, { files, orphans, filter })`**: the index as a network of tags and the items that carry them: a node per tagged item joined to its tags, a node per untagged item, and a text filter. With nothing switched on it is `tagGraph`.

## 0.2.0: 2026-09-29

- **`tagGraph(items)`**: the index's tags as a network: `{ nodes: [{ id, count, type }], edges: [{ source, target, weight }] }` over engine items (`id` + `tags[]`), tags lower-cased. The node graph is a view of the search index (ruling D4); moved here from kol-markdown's `buildTagCooccurrence`. In the self-check.

## 0.1.0: 2026-09-28

- **First release: the engine tier's second package** (ARCHITECTURE §3).
- `parseQuery`: the query language: `tag:`, `#tag`, `kind:`/`is:`, `space:`/`in:`,
  `category:`, `-negation`, `"phrases"`, `after:`/`before:` dates, and **smart terms**, a bare
  word that names a facet value in the index (`atom` → category Atoms) becomes that filter; quote
  it to search the text. Every token is returned with how it was read.
- `createIndex` + `search`: AND across terms, each term scored by the best field it hits
  (title exact › prefix › word start › contains › tag › heading › keyword › description › body),
  every hit returned as a **reason**; facet counts are disjunctive (a field is counted with every
  other filter applied); `scope` is the UI's hard filter.
- `matchSearchItems`: kol-workshop's substring predicate, moved here unchanged; the palette runs
  on it until it moves to `search`.
