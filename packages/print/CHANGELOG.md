# @kolkrabbi/kol-print

## 0.3.1: 2026-12-31

- Change of look: `PrintStudio` puts its actions in the Rail's `footer`: a line over them, 12 over and under. It was 16.
- Needs kol-component 0.485.0.

## 0.3.0: 2026-12-29

- CHANGE OF LOOK: `PrintStudio` stands in the Chassis: a 240 left rail, the pages on `A4Canvas`, and a sample text when it is given none.
- Letter and Invoice (new) beside Document. `flow(src, meta, studio, { layout })`.
- Logo, side, font, margins and one colour, kept in the browser. `pageOf`, `FONTS`, `MARGINS`, `LAYOUTS` and `sheetsDocument` (new).
- Text is edited on the page. The logo is pressed to swap, move or take away.
- `PrintStudio` takes `layout` and `onChange`.
- A space between a word and a mark, or between two marked words, is no longer lost.
- A text with no title of its own takes its first heading as its name, not Untitled.
- Needs kol-component 0.474.0.

## 0.2.3: 2026-12-21

- PrintStudio's Layout picker is MenuDropdown (Dropdown is its old name).

## 0.2.2: 2026-12-17

- PrintStudio's fields, Layout dropdown and export buttons take the new size names (`xs`); PDF is the `primary` Button.

## 0.2.1: 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.2.0: 2026-12-09

- **Home is kol-ds-ui** (`packages/print`; plan-2026-12-09-folio-tickets-and-leftovers 1.3), moved from kol-branding `packages/kol-print` whole.
- **`@kolkrabbi/kol-print/studio`**: `PrintStudio`, from kol-styleguide, beside the engine; kol-component and React are optional peers, needed for this entry only.

## 0.1.2: 2026-12-05

- **The source now lives in kol-branding** (github.com/Tor-Grimsson/kol-branding, `packages/kol-print`), moved from kol-ds-ui with the rest of the brand side. Nothing in it changed: the package name, its exports and every import path are the same. No code change.

## 0.1.1: 2026-10-29

- The package description cut to a label (the metadata gate). No code change.

## 0.1.0: 2026-10-28

- **New engine** (PdfToolsFromStudio, kol-hq, user: one package that `/kol-print` and kol-website's apps/record both call). The dotfiles `/kol-print` pipeline moved in, ESM, its code verbatim: `flow` (kol-docs markdown → the sheet's HTML), the pagination script (`paginateInDocument` in a browser, `paginateHtml` for headless Chrome), `sheetHtml`, `printHtml`, `toDocxBlob`, `toDocxBuffer`, `toMarkdown`, `SHEET_CSS`, and the `kol-print` CLI. What changed is the studio: its details and logo are the caller's (`--studio`), so no studio's kennitala or phone ships. Proved against the dotfiles tool on two documents: PDFs pixel-identical, DOCX body and MD identical (the DOCX logo's alt text now names the studio). The CLI waits for web fonts before printing (`--virtual-time-budget`), record's render-pdf lesson.
