# DocsKbdInTables: docs draw Kbd in a table

**Staged:** 2026-12-29, from a kol-hq session. The user: *"ask for docs to put kbd in a table"*.

---

## The problem, in one case

`MarkdownBody` (kol-framework 0.96.0), which `DocsSite` and `DocsArticle` draw their pages with, never uses `Kbd`. A table of shortcuts shows its keys as plain text. The case is dotfiles' reference cards, `~/.dotfiles/ref/tmux.md`:

| keys | does | close |
|---|---|---|
| pfx C-t | scratch shell popup (cwd) | type exit |
| pfx C-f | ref-card picker (ref-pick) | esc · q |

## What it should do

- In a table whose first column is headed `keys`, that column is drawn as keys, not plain text. Two looks, both fine by the user (*"or just use a token style? that goes in table, but both is fine as options"*):
  - `Kbd`: each key is a kol-component `Kbd`, and a typed command (`cday`) stays text.
  - Token: the cell takes a token style, as inline code has.
- The markdown is not changed for it: the same files are read in the terminal.
- It works in every docs page with no prop to pass.

kol-hq's old app told a key from a command with `chord` in `kol-hq/_local/retired/001-apps-site/src/card-blocks.jsx`.

## Definition of done

- [ ] `ref/tmux.md` in `DocsSite` shows its keys as `Kbd` or in the token style
- [ ] a table with no `keys` column is drawn as before

## ✅ RESOLUTION: 2026-12-29

In a table whose first column is headed `keys`, each key in that column is drawn as `Kbd`; a typed command stays text. The markdown does not change and there is no prop. Shipped in kol-framework 0.98.0. Built without a check run or a look in a browser, on his word.
