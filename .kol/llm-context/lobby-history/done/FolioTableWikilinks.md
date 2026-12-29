# FolioTableWikilinks: a wikilink in a table does not open

**Staged:** 2026-12-29, from a kol-hq session
**Package:** kol-folio 0.23.0

---

## The problem, in one case

In a markdown table the bar in a wikilink is escaped, or it would end the cell: `[[01-sleeves\|Sleeves]]`. In Folio's reader that link is plain text. Outside a table the same link opens.

## Where

`packages/folio/src/shelf.js`, the `[[target|label]]` replacement: the target it reads is `01-sleeves\`, with the backslash, and no document has that name. kol-framework's own form (`markdownForms.js`) reads `\|`.

## Definition of done

- [ ] `[[page\|label]]` in a table opens the page

## ✅ RESOLUTION: 2026-12-29

Folio's reader reads `[[page\|label]]` the way `MarkdownBody` does, so a wikilink in a table opens its page. Shipped in kol-folio 0.24.2, kol-framework 0.98.0. Built without a check run or a look in a browser, on his word.
