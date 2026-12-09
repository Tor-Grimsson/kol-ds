# @kolkrabbi/kol-folio

Folio: a library of texts, its reader and its writer, over a client and a library you pass in. The package fetches nothing, names no bucket and knows no corpus.

```jsx
import { Folio } from '@kolkrabbi/kol-folio'

<Folio client={client} library={library} base="/folio" />
```

`base` is the path Folio is mounted at. With it, Folio brings its own router, so it sits outside the host's. Without it, Folio uses the host's router and owns its root.

`library` is the host's own reading of its corpus: `{ BOOKS, DOCS, SHELVES, SUBSHELVES, keyOf, findDoc, relatedOf, tagsOfBook, fmtDate }` (`apps/folio/src/lib` in kol-ds-ui is one).

The client's contract is in `src/client.js`: `list`, `read`, `save`, `create`, `convert`, `meta`, `upload`, `assetUrl`, and the optional `check`.

In the host's stylesheet, after kol-theme:

```css
@source "../node_modules/@kolkrabbi/kol-folio/src";
@import "@kolkrabbi/kol-folio/kol-folio.css";
```

Consumer contract as every KOL package: Vite and Tailwind v4. The writer shows only in a dev build (`import.meta.env.DEV`). Live: `apps/folio` in kol-ds-ui.
