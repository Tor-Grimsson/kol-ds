# @kolkrabbi/kol-folio


## 0.5.0 — 2026-12-09

- **Features** (plan-2026-12-09-folio-tickets-and-leftovers W1): a place in the library's rail and a route under `base` each.
- **`dashboard`**: the host's board as a Dashboard place, Folio's frame around it (kol-website's FolioDashboardSlot).
- **Resume**: when the host's library has a `resume` shelf, its documents (bio, timeline, letters, projects) become kol-resume's Source, Library and treatments under `/resume`, Source and Library rows under it (FolioResumeFeature). New dependencies: kol-resume, yaml; peer kol-styleguide >=0.35.0.
- **Print**: kol-print's PrintStudio as Folio's own Print place; every document has a Print action; `print` takes the studio's details. Peer kol-print >=0.2.0.
- **Brand-book reader**: a document with `type: brand` or the `type/brand-book` tag draws ramp tables as swatches, embeds as an asset grid and the type tables as specimens (FolioBrandBookMode); `docs/03-embeds.md` ships with the package.
## 0.3.2 — 2026-12-09

- Fix, found by kol-fxr: Size and Style set nothing on a selected word, from the tool row or the Format menu (Chrome drops the marked span `insertHTML` put in). The browser wraps the selection itself now and the spans it made take the style: one undo step, the selection kept, a selection across paragraphs wrapped per paragraph. Checked in Chromium on a bare page.

## 0.3.1 — 2026-12-09

- The writer's preview draws the `docs` text style, as the reader does (plan-2026-12-08-ds-owns-the-ui 3.5); it drew the retired `folio` style.

## 0.3.0 — 2026-12-09

- plan-2026-12-09-writer-phone-tools W1: `Rich`'s Format menu lists the tool row's **Size**, **Style** and **Text colour**, so a narrow tool row's More menu reaches them (kol-fxr's phone walk found all three lost at 390). Size and Style are rows that open a list, a new row shape `{ label, items }` beside `[label, run, keys, checked]`, `'-'` and `{ heading }`; `menuItems` and `CommandPalette` read it. A host with its own converter of these rows must read it too. Text colour opens the tool row's picker, hung from the tool row when its button has wrapped out of sight.
- W2: new exports `ToolRow`, `menuItems`, `barMenus`, `CommandPalette`, from a new `ToolRow.jsx` that reads no library (EditorChrome.jsx re-exports them), for a host that takes only the writer.

## 0.2.3 — 2026-12-09

- Fix, found by kol-fxr: `Rich` no longer imports Media.jsx or shelf.js, which read the host's library as they load (`Cannot destructure property 'BOOKS' of 'library(...)'`), so a host that takes only `Rich` loads. `urlOf` and `ImagePicker` are handed in (FolioWrite hands in folio's); without an `ImagePicker` the image button opens nothing, and `urlOf` defaults to a file's own `url`. Checked: the index now loads only Folio, Rich, client and settings; the rest stays behind the routes' lazy import.

## 0.2.2 — 2026-12-09

- Fix, found by kol-fxr: importing the package died with no client set (`Cannot read properties of null (reading 'read')`). Media.jsx and FolioDocument.jsx read the client when the module loaded; they read it at first use now, and no client reads as no images, no buckets and no timeline. A host that takes only `Rich` needs no client.

## 0.2.1 — 2026-12-09

- Fix: `bg-ui-line`, a utility KOL does not define, is `bg-(--kol-ui-line)` (Rich, FolioWrite, Browser), so their rules draw outside an app that defined it.

## 0.2.0 — 2026-12-09

- `Rich` is exported, merged with kol-fxr's writer (plan-2026-12-08-ds-owns-the-ui 3.2), with `withFonts`, `withoutFonts`, `lorem`, `LOREM_SENTENCE`, `LOREM_PARAGRAPH`, `LOREM_WRAP`, `CANVASES`, `groundOf`, `paperTheme`. New optional props: `urlOf`, `ImagePicker`, `hideRuler`, `keptView`, `onKeepView`, `scrollerRef`. A document's paper and ink read variables that exist now (`--color-ground` and `--color-text` were never defined, so the paper never showed).

## 0.1.0 — 2026-12-09

- New package: Folio's library, reader and writer, lifted out of `apps/folio` as they were (plan-2026-12-09-kol-folio-package). `Folio` takes `client`, `library` and `base`; the library modules (which texts make a book, on which shelf) stay with the host; `kol-folio.css` carries its rules.
