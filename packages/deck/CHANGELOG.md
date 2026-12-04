# @kolkrabbi/kol-deck

## 0.4.2 — 2026-12-03

- A comment in `webFonts.js` named the wrong theme sans; it is Inter. No behaviour change.

## 0.4.1 — 2026-11-12

- The Present button names `play-solid`, so it keeps the filled glyph now that `play` is outline (kol-icons 0.69.0). Peer `@kolkrabbi/kol-icons` >=0.69.0.

## 0.4.0 — 2026-11-08

- **Changed: `DeckFile` and `DeckSettings` are modals on kol-component's `ModalShell`** (plan-2026-11-08-outstanding W2.2) — over the scrim on the lift panel, where each was a bare column on an opaque page. The title is the shell's header, the actions its footer; content and copy unchanged. Peer `@kolkrabbi/kol-component` >=0.356.0.

## 0.3.0 — 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.2.3 — 2026-11-04

- Align icons moved to the `-solid` names (kol-icons 0.63.0 gave the bare `align-*` names to new outlines), so the alignment buttons keep their filled look.

## 0.2.2 — 2026-10-29

- **The filmstrip clears the frame's rail by itself** (LayoutsAppPages): with no `railLeft` it starts where the editor does, measured, so it never covers a site rail or an app rail, dragged or collapsed. A `railLeft` still wins.

## Unreleased — 2026-10-23

- **No `kol-helper-*` on a sentence** (kol-ds-ui `validate:helper-text`, 2026-10-23 — the helper scale is single-line chrome, 01-foundations/03-typography.md:29). Empty states and notes that are sentences wear `kol-mono-*` at the same size; labels are untouched.

## 0.2.1 — 2026-09-30

- Comments only: one spelling, `color`.

## 0.2.0 — 2026-09-29

- **New is a blank deck.** `open={NEW_DECK}` is a deck not saved yet, in the editor on the first layout, no name asked; the first Save files it ("Untitled deck"). New deck on the shelf opens the same. `NEW_DECK` exported; `DeckEditor unsaved` keeps Save live before the first edit.
- `DeckEditor` — the header wraps on a phone; at 390 its right cluster rode over the left. `Save` is the default tone, not the inverted fill.

## 0.1.1 — 2026-09-27

- `DeckEditor` wears the tool frame — `PageShell` fixed · bleed, where it was `capped` (the site
  tier's container and 64px block padding): the editor sat narrower and lower than the list it
  opens from, and scrolled past the fold under the filmstrip.

## 0.1.0 — 2026-09-27

- **First release.** Presentations as a tool, from kol-olina's brand decks: slides as data (a 1920×1080 stage of text, image and rule layers; `./model` is the pure model), `SlideRenderer` / `SlideThumb`, the editor (`DeckEditor`: `SlideStage` with snapping, rulers, guides and rotate; `SlideInspector`; the filmstrip; undo; copy/paste; deck settings; present mode), `DecksCatalog`, and `Decks` — the whole tool over a client (`listDecks` · `loadDeck` · `saveDeck` · `deleteDeck`). Exports: PNG, PDF (pdf-lib), **PPTX** (pptxgenjs — editable slides), and the `.deck.json` file. Export fonts are read off the page's own `@font-face` rules, so a deck embeds whatever the app serves.
- Fixed on the way in: clicking a layer now focuses the stage, so nudge / Delete / Esc work after a click.
