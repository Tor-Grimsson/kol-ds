# @kolkrabbi/kol-notes

## 0.4.0 — 2026-12-25

- BREAKING: `NoteEditor`, `NotesCatalog` and `NoteThumb` are no longer exported; `Notes` draws them (`docs/operations/01-release/04-retirements.md`).

## 0.3.2 — 2026-12-16

- Its controls pass the new size names, 24 high as before. Needs kol-component 0.456.0 and kol-theme 0.297.0.

## 0.3.1 — 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.3.0 — 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.2.0 — 2026-09-29

- **New is a blank page.** `open={NEW_NOTE}` is a note not saved yet — the editor, empty, no name asked; the first Save names it (frontmatter `title`, else the first heading, else "Untitled note"), creates the row and opens it by its slug. New note in the list opens the same. `NEW_NOTE` and `blankBody` exported.
- Frontmatter is read from **`@kolkrabbi/kol-markdown`** directly (a dependency), not kol-component's re-export.
- Peer floor: kol-component >=0.229.0 (the blank note's "Not saved yet").

## 0.1.0 — 2026-09-27

- **First release.** Notes as a tool: a note is a database row with a markdown body (kol-olina's brand notes). `Notes` (the whole tool over a client: `listNotes` · `loadNote` · `saveNote` · `deleteNote`), `NotesCatalog` (CatalogPage shelf, article cards, favourites filter), `NoteEditor` (kol-component's `DocumentEditor` in the page — the title is the frontmatter's, drafts in browser memory, ⌘S), `NoteThumb`, and the pure helpers `starterBody` · `titleOf` · `tagsOf` · `previewOf` · `slugFor`.
