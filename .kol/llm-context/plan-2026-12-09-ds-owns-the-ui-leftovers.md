# Plan — What DS-owns-the-UI left parked

**Raised:** 2026-12-09, at the milestone closing plan-2026-12-08-ds-owns-the-ui. Nothing here is being worked; each item waits on him or on another repo.
**Status:** PARKED, all of it.
**Shape:** W › phase › list.

## PARKED

- **The markdown page's copies retire from kol-ds-ui.** `MarkdownPage`, the `research` and `site` rows, `[data-markdown="research"]`, `[data-markdown="site"]` and `.kol-sheet` go to `_local/retired/` with kol-framework and kol-theme bumped. Waits on kol-website's record importing `MarkdownPage` from kol-styleguide (its ticket `MarkdownPageFromStyleguide`). He said not to touch the website from this session.
- **His look at the pictures.** `_local/trash/_media/screenshots/001-before-888/087` and `088` (article set; the column sits left of centre with no left rail), `089` to `091` (layer row, colour row picker, docs rail at 900), `092` to `094` (fxr's docs before and after).
- **Kolbox as the default** (old 4.5): after he has seen the website and the brand guide in Kolbox.
- **Write on a phone, the reader in fxr, Monitor and Type on a phone:** plan-2026-12-09-writer-phone-tools, parked. A picture goes to him before anything is built.
- **Seen 2026-12-09:** `ReaderPage bare` and `crumbs` on kol-fxr's docs page (`_local/trash/_media/217-unseen-phases/ds-owns-the-ui-leftovers-bare-crumbs.png`), a document opened through kol-branding's library page (`_local/trash/_media/217-unseen-phases/ds-owns-the-ui-leftovers-branding-doc.png`), the folio text style's retirement (`_local/trash/_media/217-unseen-phases/ds-owns-the-ui-leftovers-folio-style.png`).
- **kol-fxr's `ColorField`** wraps `ColorInputRow`, and no fxr screen draws it (`KineticPanel` is registered, never read). kol-fxr's to rule.
- **The colour field's label-above form with a 32 swatch** and `LabeledControlSection` heads in the docs rail were not built; nothing uses the first, the second looks different from `DocsRail`'s heads.
- **Figma, his plan:** a page for everything, from screenshots first, to map what exists and what is needed. The 48 lifted parts and the three forks are not in Figma.
- **fxr's Home toolbar is not folio's** (his picture, 2026-12-09: "we just went through this at folio. why is it not the same??"). `kol-fxr/src/editor/pages/Home.jsx:547` still draws its own `Dropdown variant="kolbox" size="xs"` for "All types" and "Last modified", taller than the grid and list toggle beside them. Fix: the filter and sort controls settled at folio, at the toggle's size. Never checked against folio's during the 48.
- **The blue icon beside the file name goes out** (his picture, 2026-12-09: "icon is wrong, it should go out"). The blue square with the waves glyph left of the "Poster draft" name key, above "Drafts", in the file title of the editor's top bar. Fix: remove it (retire, never delete); the name key and its chevron stay. Where it is drawn (kol-fxr or the lifted title part in KOL) not looked up yet.
- **The editor opens with the file rail open** (his picture, 2026-12-09: "editor should open with this rail open"). The left rail beside the tool rail, with the file name and "Drafts", Pages and Layers. Today the editor opens with it shut. Fix in kol-fxr: its default state is open when the editor loads. Where the default is set not looked up yet.
