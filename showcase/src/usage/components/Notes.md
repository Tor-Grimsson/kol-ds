# Notes

- **Package:** `@kolkrabbi/kol-notes`
- **Category:** flat
- **Family:** Reader
- **Tags:** `family/reader` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** MarkdownPage

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/libraryTools.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |
| 3 | 1 | `kol-website/apps/record/src/App.jsx` |

## Import

```jsx
import { Notes } from '@kolkrabbi/kol-notes'
```

## Real usage

From `kol-branding/apps/brand/src/hub/App.jsx`:

```jsx
<Notes {...notes.props} open={open} onOpenChange={(s) => navigate(s === NEW_NOTE ? '/notes/new' : s ? `/notes/${encodeURIComponent(s)}` : '/notes')} />
```

From `kol-website/apps/record/src/App.jsx`:

```jsx
<Notes />
```

From `kol-branding/fixtures/media-fixture/src/libraryTools.jsx`:

```jsx
<Notes {...notes.props} open={slug} onOpenChange={setSlug} />
```

From `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx`:

```jsx
<Notes key={`notes-${key}`} list={ctx.notes.at[passage]} ms={ms() !== undefined} ctx={ctx} />
```
