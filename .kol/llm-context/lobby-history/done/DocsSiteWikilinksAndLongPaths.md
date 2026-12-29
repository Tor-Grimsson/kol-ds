# DocsSiteWikilinksAndLongPaths: two faults in the standalone docs

**Staged:** 2026-12-29, from a kol-hq session
**Package:** kol-shell 0.190.0

---

## 1. A wikilink in a heading

`## 2. tmux → [[10-tmux-help|help]]` in a page. The heading is drawn with the link's label, and its `id` is made from that. `headingsIn` (`packages/shell/src/DocsSite.jsx`) takes `[text](url)` apart but not `[[page|label]]`, so On this page prints the brackets, and its `id` is another one: the entry does not jump.

The case: `~/.dotfiles/docs/kol-cli/01-cli-cheatsheet.md`.

## 2. A long path in a card

`DocsCards` (`packages/shell/src/DocsCards.jsx`) does not break a long unbroken word. A description that holds a path makes the front page scroll sideways at 390. kol-hq wraps the site in `wrap-break-word` for now.

## Definition of done

- [ ] an On this page entry for a heading with a wikilink shows the label and jumps to the heading
- [ ] a card whose line is one 80-character path stays inside the page at 390

## ✅ RESOLUTION: 2026-12-29

On this page and search read a wikilink in a heading as its label, and the entry jumps to the heading. A long path breaks inside its front page card. Shipped in kol-shell 0.192.0, kol-framework 0.98.0. Built without a check run or a look in a browser, on his word.
