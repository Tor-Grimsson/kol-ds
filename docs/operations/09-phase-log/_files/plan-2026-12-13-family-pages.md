# Plan — The previews fixed, the family pages pictured, the two Styles explained

**Raised:** 2026-12-13. Takes over the unbuilt preview work of `plan-2026-12-09-showcase-one-style-switch.md` (its W1 and W2). His words: *"there are groups, either those groups are listed in the same or a few mds in docs right? so it would be helpful to see an image screenshot wikilinked like we have done before"*, and *"where are we on the showcase preview? … has that changed the preview? does it still have multi select? whats in the view?"*
**Status:** BUILT 2026-12-13, see `docs/operations/09-phase-log/2026-12-13-family-pages.md`. Six previews its one-per-card check missed are 3.1 of `plan-2026-12-15-showcase-noticed.md`.
**Shape:** W › phase › list.
**Laws carried:** a picture is taken from the showcase preview, never drawn; the page is generated and gated like the tracker, never hand-listed; both Styles pictured side by side as on `07-unused-components.md`; docs framework (frontmatter, `NN-` names, wikilinks with display, `related:` both ways).
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then the pictures opened and read, not sampled.

## Where the showcase preview stands (read 2026-12-13)

The preview faults he walked on 2026-12-09 (35 points) were planned in `plan-2026-12-09-showcase-one-style-switch.md`, which was parked with its preview work unbuilt. What landed since, through other plans: the `variant="kolbox"` words left the call sites, the families replaced the proposed sets, 19 unused components retired, the mono classes follow the Style. What did not:

- **The preview card's Theme menu cannot show Default on a Kolbox site.** It adds Kolbox to the card but cannot take it away, so with the site on Kolbox (the showcase's default) its "Default" shows Kolbox. The site's own Style switch works (see The review).
- **Cards still stack examples.** 0 previews export one main use plus labelled examples; 110 still hide variants behind the menu and many stack several unlabelled examples on screen.
- **Empty cards and empty pages.** No check for a card that draws nothing; 52 components have no preview, no host and no ruling.
- The multi-select is the one picker (Variant, Tone, Size, Align, State, Theme, Background) and stays; only its Theme column goes.

## The review (2026-12-13, measured on the running showcase)

1. **1.1 as drafted was already built; the draft repeated the 12-09 plan's reading without checking it.** Measured: with `kol-style` saved as `default`, `<html>` carries no kolbox and Button draws JetBrains Mono 12; saved as `kolbox`, Inter 11. `⌘ + ,` opens Settings, which has Mode (System, Dark, Light) and Style (Default, Kolbox), and the shortcut is already in the shortcuts list. The `data-theme-variant="kolbox"` in `index.html` is the showcase's default before first paint, not a lock. What is left of 1.1 is the card's Theme column.
2. **The brand colour file cannot simply leave.** `kol-brand-color.css` holds two things: the hue ramps (`--kol-color-yellow-*` and seven more, 40 values) and the brand's accent rebind. kol-theme defines none of the ramps and reads them in four files (`kol-color.css` 61, `kol-typography.css` 666 to 673, `kol-components-atoms.css` 1262, `kol-components-workshop.css` 821). Dropping the import would break KOL's own rules. The ramps are KOL's and move to kol-theme first.
3. **The `variants` exports stay.** The draft carried the 12-09 line "0 `variants` exports left". The multi-select's axes are his own rulings (2026-09-30 *"atom button had dropdown for variant, tone and size"*, 2026-10-27 *"shouldnt we be using the multi-dropdown?"*). One component per card is about previews that stack several on screen; an axis flips the one component in place.
4. **FxrParts and MenuMap are Kolbox reference pages** (each beside fxr's own picture). "Follow Settings" would draw them in Default beside a Kolbox picture. The fault is where they set the Style: on `<html>`, changing the whole site. They set it on their own container.
5. **1.3's empty-card run and 2.1's picture run open the same pages.** One script does both: it pictures each preview and fails an empty one.
6. **A visible change comes with the patches leaving:** the showcase's Default accent is the ink today (`#121215`, the patch); without the patch it is kol-theme's own accent (`#0d99ff` light, `#0c8ce9` dark), which is what an app with no brand draws. Shown to him in 1.1b's pictures.
7. **The stacked count is stale.** "82 previews stack three or more" is the 12-09 number over 534 files; there are 492 now. 1.2 counts first.

## W1 — The previews fixed

### 1.1 — The card's Theme column goes
- The site's Style is Settings' (`⌘ + ,`, Display, Style), measured working. The preview card's Theme column is removed; Background stays.
- **Acceptance:** PreviewCard sets no `data-theme-variant`; the multi-select lists no Theme; a preview draws Default with the site on Default and Kolbox with the site on Kolbox, measured on Button.

### 1.1b — Nothing in the showcase overrides the system
His question (2026-12-13): *"are there other such obvious breakers?"*
- **The brand's colours.** His words: *"showcase shouldnt show any kolkrabbi branding, since its a design system not a brand guide"*, then *"the ds is still kolkrabbi it just doesnt need to describe kolkrabbi branding"*: the name and wordmark stay, the brand's identity does not. Earlier rulings in the same line: 2026-09-28 (the header says design system), 2026-09-30 (*"accent should be white, not yellow"*), the brand apps left 2026-12-05.
  - The eight hue ramps move from kol-framework's `kol-brand-color.css` into kol-theme (they are KOL's palette, read by kol-theme itself); the brand file keeps the accent and palette rebind and imports nothing new. Both packages published, consumers unaffected (same names, same values).
  - The showcase drops the brand import and its two patch blocks in `showcase/src/index.css` (96 to 112).
- **Two reference pages set Kolbox on `<html>`.** `sets/controls/pages/FxrParts.jsx` and `MenuMap.jsx` set it on their own container (with `data-theme`, as the preview card did), so the site's Style is untouched.
- **Two previews pin a look.** ConstructionForm (Kolbox and light) and SpecimenFooterGroup (dark) draw in whatever Settings says, unless the pin is the content, said in the file.
- **Acceptance:** `kol-brand-color.css` is not imported by the showcase; every `--kol-color-<hue>-*` kol-theme reads resolves with kol-theme alone (a script over the four files prints 0 unresolved); nothing in `showcase/src` writes `data-theme-variant` on `<html>` outside the shell's Style code; a set `data-theme` remains only in the listed places that show both modes on purpose (the specimen sheets, the open-questions comparisons); before and after pictures of Button, Tag and a chart in both Styles and both modes.

### 1.2 — One component per card, more on request
- His rule (P20), confirmed 2026-12-13 (*"indeed yes preview should be one component per card"*): the card shows one component, its main use, centred; every other example sits behind "Show all", each labelled. A preview exports `default` and `examples`; its `variants`, `sizes`, `tones` and `states` stay as the multi-select's axes. Real pictures from the fixtures, never "MISSING".
- Counted first: a script lists every preview whose `default` draws more than one component on screen.
- Built first on ButtonGroup, ButtonSplit and ContentCard, shown to him, then every preview.
- **Acceptance:** the list is written here; a gate counts top-level examples in each `default`: 0 over one; 0 "MISSING" placeholders.

### 1.2b — Previews keep the laws the components keep
- The tracker's checks run over `showcase/src/previews/`: 46 files type mono by hand (75 places), 54 type a colour (269 places). A preview's own text takes a KOL type class that follows the Style; a typed colour becomes a token, except where the colour is the content (a swatch, a board theme), listed by name.
- **Acceptance:** 0 previews typing the mono face; 0 typed colours outside the listed content; the count is a gate.

### 1.3 — No page is empty
- The 52 with nothing each get a preview, a `SHOWN_IN` host or a `NO_PREVIEW` reason.
- **Acceptance:** 0 components with no preview, no host and no ruling, and `validate:roster` fails a new one.

## W2 — One generated page per family

### 2.1 — The pictures
- `scripts/picture-families.mjs` opens `/components/preview/<Name>` in Default and Kolbox and writes `docs/documentation/03-components/_assets/families/<family>/<name>--default.png` and `--kolbox.png`. A component shown in a host is pictured by its host's picture; one ruled no preview gets no picture and says why. The same run is the empty-card check: it fails a preview whose area draws nothing, in either Style.
- It starts the showcase on a task port and stops that process when it ends; run by hand (`pnpm picture:families`), not in `validate`.
- **Acceptance:** one pair of pictures per previewable component; the run prints 0 empty cards, 0 loaders and 0 page errors; every picture opened and read.

### 2.2 — The pages
- `pnpm extract:families` writes `docs/documentation/03-components/families/NN-<family>.md`, one per family: what the family is (from the taxonomy table), its tracker numbers, then a row per component: name, state on the tracker, the two pictures wikilinked (`![[../_assets/families/<family>/<name>--default.png|320]]`).
- A families INDEX lists the 14 pages; `00-taxonomy.md` § Family links each family's row to its page.
- **Acceptance:** 14 pages; every component of every family appears on exactly one; `validate:families` regenerates and compares, and fails a component whose picture file is missing.

### 2.3 — The system docs point at their family
- Each family's system doc (`06-store-system`, `08-chess-system`, `09-dashboards-system`, `04-workshop-system`, `07-content-system`, `15-media-uploads`, `26-kolbox-system`) gets one line linking its family page, `related:` both ways.
- **Acceptance:** every family that has a system doc links its page, and the page links back.

## W3 — The two Styles explained, side by side

His words (2026-12-13): *"will kolbox and default have their colors in showcase somewhere? explained in use? like with ascii diagrams? … what about corner radiuses? and other rules? what about the text styles? or the article, docs and other rich text styles?"* Today the Foundations pages (Tokens, Color, Typography, Tones) draw live values and follow the Style, but nothing puts Default beside Kolbox or says where a value is used.

### 3.1 — The values, generated
- `scripts/extract-styles.mjs` reads kol-theme and writes `showcase/src/usage/styles.json`: for Default and Kolbox, in light and dark, every role a Style sets (grounds, inks, lines, fills, accent, palette), the radius steps, the control ladder (height and text per step), the UI type (face, size, line height per role) and the rich-text sets (article, docs, workshop: face, size and measure per element).
- **Acceptance:** every value in the file equals the computed value on the running showcase for that Style and mode (a script compares all of them, prints 0 differences); `validate:styles` regenerates and compares.

### 3.2 — The Styles page in Foundations
- `/foundations/styles`: two columns, Default and Kolbox, each drawn in its own Style whatever the site is on (the one place that sets a Style on a container, listed in 1.1b's exceptions). Sections: Colour in use (a small app frame, page, rail, field, button, menu, each region labelled with the role that paints it), Corners, Control sizes, Text styles, Rich text (one article and one docs sample per column).
- Each section's table comes from `styles.json`; a value that differs between the Styles is marked.
- **Acceptance:** every role, radius step, ladder step and type role in `styles.json` appears on the page in both columns; each column's computed values equal its Style's; his look.

### 3.3 — The same in the docs
- `docs/documentation/01-foundations/19-styles.md`, generated from the same file: the two Styles in tables, a text diagram of the app frame naming the role on each region, and the page's pictures wikilinked from `_assets`. `02-color.md`, `03-typography.md`, `09-sizes.md` and `18-kolbox-reference.md` link it, `related:` both ways.
- **Acceptance:** the page passes the docs gates and `validate:styles`; no value on it differs from `styles.json`.

## W4 — Logged
- Phase-log entry, the plan copied to `_files/`, a row on `06-one-system.md` Plans.
