# DocsArticle lets the app hold its rails and its folders

**Staged:** 2026-12-28 · from a kol-monitor session
**Change:** one file, `kol-shell/src/DocsArticle.jsx`; additive, every prop optional

---

## The problem, in one case
Monitor's docs are on `DocsArticle` (kol-shell), as the chess app builds them. Three things an app cannot do:

1. `[` and `]` open and shut the two rails on Rack, Field, Stage and Create. In Docs they do nothing: `DocsArticle` holds both rails itself and takes nothing to open or shut them.
2. Every folder in the rail starts open (`NavGroup` with no `open`), so a vault of 41 pages opens as one long list, and there is no way to say otherwise.
3. On this page lists only `h2[id]`. A page whose chapters are h3 gets no list and no hint why.

## The fix
Options, all optional, defaults as today:

- `leftOpen`, `onLeftOpenChange`, `rightOpen`, `onRightOpenChange`: controlled rails. Unset, it holds them itself.
- `railKeys` (default `false`): `true` binds `[` and `]` to the two rails itself, with the same guard the Chassis's working screens use (not while typing, not with a modifier). An app with its own bindings leaves it off and uses the four props above.
- `foldersOpen`: `'all'` (today) | `'current'` (only the folder holding the open page) | `'none'`, or a function `(folder) => boolean`. Plus `openFolders` and `onOpenFoldersChange` for an app that keeps the state itself.
- `headingLevels` (default `[2]`): which heading levels On this page and the open page's chapters list, such as `[2, 3]`, the deeper level indented.
- `renderRail(parts)`: the app draws the left rail itself and is handed the pages, the open page and its headings; unset, today's rail.

**Asked for as options on purpose** (the user, 2026-12-28: make the tickets give more options, so the same thing is not gone through again for the next variation). Where a name here clashes with one the package already uses, take the package's name; the options matter, not the spelling.

## Rejected alternative
Only binding `[` and `]` inside `DocsArticle`. It fixes the keys and leaves the folders and the heading levels as three more tickets.

## Definition of done
- [x] with `leftOpen={false}` the left rail is not drawn and the text column takes its room; same for `rightOpen`
- [x] `railKeys` toggles each rail on `[` and `]`, and does nothing while a field has focus
- [x] `foldersOpen="current"` opens one folder on load, the one holding the open page
- [x] a folder shut by hand stays shut when `current` changes and the component is not remounted
- [x] `headingLevels={[2, 3]}` lists both levels in On this page and in the rail
- [x] all unset: identical to today
- [x] documented with the chess app using at least `foldersOpen`

## ✅ RESOLUTION: 2026-12-28

**kol-shell 0.186.0**, on npm.

`DocsArticle` takes `leftOpen`, `onLeftOpenChange`, `rightOpen`, `onRightOpenChange`, `railKeys` (default `false`; `[` and `]`, not while typing), `foldersOpen` (`'all'` default, `'current'`, `'none'` or a function), `openFolders`, `onOpenFoldersChange`, `headingLevels` (default `[2]`) and `renderRail({ pages, current, headings })`. Every Definition of done line was read true in the browser.

Two notes for kol-monitor: under 768 the Menu button still opens the left rail when `leftOpen` is false. An app that gives `DocsArticle` a `key` per page remounts it and loses the folders and rails changed by hand, so drop the key or hold them with `openFolders`, `leftOpen` and `rightOpen`.
