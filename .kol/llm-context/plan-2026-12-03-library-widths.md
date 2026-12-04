# Plan — Library widths: doc frames back to the convention, PlaybackBar copies the code

**Raised:** 2026-12-03, him. Points verbatim: P1 *"why is this so wide? relative to the convention?"* (QuickLookFrame `1298:12507`, 5012 wide); P2 *"and why is the control weird?"* (PlaybackBar in Quick Look's video kind); P3 *"look at the convention width, why are you breaking it here"* (Modal `1298:12344`, 2988 wide); P4 *"wrap to plan"*; P5 *"22 invalid assets"* (the publish dialog); P6 *"same here width and style? f.e. no section has styled fill and all have border which they shouldnt? those styles should exist in util right?"* (Organisms); P7 *"every page breaks the rule for no good reason... I can understand specific instances needing more width, but there must be a reason... f.e. atoms is great.. thats the only good page."* (Modules, Layouts section 5200 wide, fill `444444`, stroke white 10 %); P8–P9 util has no structure; P10 *"ATOMS in the RULE we are setting for figma structure GOING FORWARD. thats nr 1 number 2 fix UTIL"*; P11 *"the reason we are putting styles for sections in UTIL is such that 444444 is NOT losse hex.. UTIL is literally for Labels and section styles that are NOT KOL-DS-UI"*; P12 *"NOT BUTTON doc JUST THIS FUCKING SETUP"* (the Atoms page); P13 *"they get ffffff at 10%"*; P14 *"these 2 already live in kol-ds-ui … they move to util right?"* (the library's local `doc` collection: annotation `9437FF`, section `FFFFFF` 10 %).
**Status:** W0, W1, W2, W4, W5, W6 built 2026-12-03; util published by him 2026-12-03. W3 and 7.1 built 2026-12-03. 7.3 built and 7.2 closed 2026-12-03, then his library publish, then he deletes the local `doc` collection.
**Shape:** W › phase › list.
**Laws carried:** page setup is `docs/operations/10-figma/06-page-setup.md`, the one source (it replaced the "min width 1600" wording this plan started with: widths come from the ladder, one width per section). Copy the code, never choose (Figma law 21). Code wins over Figma. Nothing deleted: Figma to `_trash` with a `_` name. Figma work goes to kol-figma-agent, one run at a time, one check at the end.
**How a phase closes:** measurable acceptance line first, then a script count in the library and a screenshot of each fixed doc frame, looked at by me.
**Reference (his rule, P10, P12):** the library's Atoms PAGE setup (`n48kE2bJtrFjl7wxst30xH` `309:88`) is the Figma structure for every file from now on: theme mode Dark set once on the page; family sections side by side, filled util `doc/section` (`FFFFFF` 10 %), no stroke; doc frames (Header, Specimen, Footer, 1600) stacked down inside, 200 apart, 200 padding; the page under its chapter in the page list. util holds the doc styles (labels, section and annotation colours), never KOL-DS-UI's.
**Time (left):** W3 one kol-figma-agent run, about 20 minutes, back to back with W2 of `plan-2026-12-03-util-off-kolbox.md`; then W7 one run, about 45 minutes (estimate); then his one library publish.
**File names:** renamed by him 2026-12-03: the library is `❖ kol-ds-ui--library`, util is `❖ kol-ds-ui--util`. Keys unchanged.

---

## W0 — 22 invalid assets block the publish (P5: *"22 invalid assets"*, his publish dialog)

### 0.1 — Properties left with no layer to drive
- Cause: last session turned two-option lists into true/false toggles and took out the kolbox and float variants, but left behind properties that no longer drive any layer. Figma skips any component with an unused property when publishing: Input, Textarea, Tag, Card, LineChart, StatTile, Modal, QuantityInput, Tab, TabsRow, ToolPalette/tool, LabeledControlSection and TableRow, plus nine `_… kolbox` sets in `_trash`.
- On each live one, a property the code has gets bound to its layer again; a property the code does not have is removed. On the `_trash` sets, the unused properties are removed.
- The audit gains `unused-property`, so a 0 covers it next time.
- **Acceptance:** 0 component properties with no layer bound, on every page including `_trash`; the publish dialog shows 0 invalid assets.

## W1 — Doc frames that break the width convention

### 1.1 — Sets with holes where removed variants sat (P3)
- Cause: sets without auto layout keep every master at a fixed position. Last session's fold cleanup took the kolbox and float variants out and never closed the gaps. Modal's five 320-wide columns sit 602 apart, so the set is 2760 wide instead of about 1984.
- On every page, each component set (and each Specimen holding several separate masters) becomes auto layout, wrapping, gap 64 both ways, padding 64. Variant order is kept: one row per value of the set's first property where it has one.
- **Acceptance:** on every page except `_trash`, the space between neighbouring masters in each set is 64 on both axes (script, ±1); Modal's doc frame is 1600 wide.

### 1.2 — Sets laid out in one row (P1, P7)
- Cause: QuickLookFrame's seven file kinds (image, video, audio, pdf, markdown, text and code) were laid in one row when the variants became kinds, so the doc frame hugs out to 5012. Modules' Layouts section (5200 wide) and the rest of the pages have the same kind of frames.
- Same fix as 1.1: the set wraps, so the doc frame lands at 1600, the width Atoms' frames have. A frame stays wider only when one master alone is wider than 1600; that frame is named in the run's report with the master that forces it.
- **Acceptance:** on every page except `_trash`, every doc frame is 1600 wide, except those whose single widest master plus padding exceeds it (listed by the script, each with that master's name and width); QuickLookFrame's doc frame is 1600.

### 1.3 — The audit measures width
- Cause: the audit, nesting and layout checks all read 0 last session because none measures width or spacing, so the 0 never covered this.
- `~/.claude/skills/kol-figma/scripts/audit.js` gains two failures: `doc-frame-too-wide` (over 1600 without a master that forces it) and `set-gap` (neighbouring masters in a set not 64 apart).
- **Acceptance:** run before 1.1 and 1.2, the audit flags Modal and QuickLookFrame; run after, it reads 0 for both checks on every page.

## W2 — PlaybackBar copies the code (P2)

### 2.1 — The master `2136:9427` against `packages/component/src/molecules/PlaybackBar.jsx`
- Cause: built for Quick Look on 2026-11-14 by an agent that picked the inverted tone and loose icons instead of copying the code, so the buttons draw white plates and the play and speaker glyphs vanish.
- All IconFrames take `variant` ghost (the speaker shows secondary only when open, as in code). Glyphs become `skip-back-15`, `play`, `skip-forward-15` and `speaker`, sizes md, lg and md, icon sizes 22, 24 and 22, as in the code. The missing playback-speed button (`chevrons-right`, ghost, md) goes in after the speaker.
- **Acceptance:** the master's IconFrame instances read, in order, `skip-back-15`, `play`, `skip-forward-15`, `speaker` and `chevrons-right`, all ghost; 0 IconFrames on the inverted tone in PlaybackBar or in any QuickLookFrame kind that holds it; a screenshot of the video kind shows every glyph against the bar.

## W3 — The library binds to util's doc colours (P6, P11, P14) — ✅ built 2026-12-03 (0 nodes bound to the local `doc` on every page, `_trash` included; 78 sections that were raw `444444` bound to util `doc/section`, strokes cleared; `section-style` 0)

### 3.1 — Every section and set in the library binds util's `doc/section`, every annotation util's `doc/annotation`
- Cause: the library keeps its own local `doc` collection (annotation `9437FF`, section `FFFFFF` 10 %), so the doc colours exist twice and drift.
- Rebind every node bound to the local `doc/section` and `doc/annotation` to util's two (same values). Measured 2026-12-03: 24 bindings (Atoms 6, Molecules 12, Typography 4, Styleguide 2). Then the local `doc` collection goes to unused; it is left for him to remove (collections are not trashed by script).
- **Acceptance:** 0 nodes in the library bound to its local `doc` collection; every section fill is util's `doc/section`, 0 section strokes; `section-style` reads 0.

## W4 — library--util gets the library's setup (P8 *"util has no structure? it shold have same setup as other figma files no? cover divder componetns, even a page that explains the variables and styles ?"*; P9 *"structure like conventions? this is what we do right? I feel like im repeating myself over and over and over"*)

### 4.1 — util is one `Page 1` — ✅ built 2026-12-03 (8 pages, 15 masters moved, audit 0 errors)
- Cause: the file checklist (kol-figma §5a) was never run on util, so its parts sit loose on `Page 1`.
- Pages: `Cover` (util Cover instance in a 1920×1080 frame), `---`, `➤　Library`, `　　↳　Components`, `　　↳　Variables`, `　　↳　Styles`, `---`, `_trash`. Components page laid like the library's Atoms page: family sections side by side, doc frames (Header, Wrapper, Specimen, Footer) stacked down, 1600 wide. Variables page: the `doc` collection and keyline colours, each swatch with its name and what it is for. Styles page: the doc text styles, each with its name and values. Masters move, never recreated, so their keys stay.
- **Acceptance:** util's page list is exactly the eight above; 0 components on any page but Components (and `_trash`); the audit on util reads 0, including `doc-frame-too-wide`, `set-gap` and `section-style`.

## W5 — The written rule says what he said (P10–P13)

### 5.1 — Undo my wrong edit, write his rule — ✅ built 2026-12-03
- Cause: after P10 I wrote raw `444444` into kol-figma §5 rule 4–5 and into the audit's `section-style` check: the opposite of P11.
- kol-figma §5: the Atoms page setup (Reference above) is the rule; sections and sets take util's `doc/section`, annotations util's `doc/annotation`; no loose hex. `section-style` fails any section whose fill is not util's `doc/section` or that has a stroke.
- **Acceptance:** §5 and the `section-style` check name util's `doc/section`; `grep 444444` in §5 and `audit.js` finds 0.

## W6 — util finished in the Atoms page setup (P8–P14)

### 6.1 — util's doc colours are the library's two — ✅ built 2026-12-03
- util's `doc` collection holds `annotation` `9437FF` and `section` `FFFFFF` 10 %, publishable.
- **Acceptance:** util's `doc` has exactly those two with those values; publishable.

### 6.2 — util's pages look like Atoms — ✅ built 2026-12-03 (audit 0; checked beside Atoms)
- Components, Variables and Styles: theme Dark on the page; family sections side by side, filled util `doc/section` (replacing the raw `444444` the last run put there), no stroke; doc frames Header, Specimen, Footer, 1600, stacked 200 apart.
- **Acceptance:** util audit 0 errors (doc-frame-tree, section-style); screenshots of each util page beside Atoms at the same zoom show no difference in kind, checked by me before any report.

## W7 — The library's own pages on the ladder (06-page-setup rows c and d, his 2026-12-03 rulings *"we should have some standard widths, like 1200 1600 2000 2200 2400"* and *"I think every column should set ONE width"*)

### 7.1 — Every library page: ladder widths, one width per section — ✅ built 2026-12-03 except Styleguide `Weights` (7.2)
- Cause: W1 brought the library's doc frames to 1600 with exceptions for wide masters, before the ladder and the one-width rule existed; util was brought to both, the library was not.
- On every library page except `_trash`: each doc frame takes a ladder width, and every doc frame in a section takes that section's widest ladder width.
- **Acceptance:** `doc-frame-too-wide` reads 0 on every page; a script count of sections holding doc frames of more than one width reads 0; one screenshot per page beside Atoms.
- Landed: Atoms, Identity, Iconset, Utilities, Sizes + effects, Sets 1600; Molecules 1600 with Content, Metric parts, Media parts 2000; Organisms 1600 with Rails + nav, Shell, Sections, Website 2000 and Decks + media 2200; Modules Layouts and Hub pages 2000; Styleguide Sheet 2400, Display and cards 2000, Ramp 2200, Samples 1600; Colors 1600 and Themes 2400. `set-gap` 0, 0 overlaps, sections 200 apart.

### 7.2 — Styleguide `Weights` — closed 2026-12-03: the master is right
- Cause: the `SpecimenWeights` master is 3209 wide (its hug width). The code is a fluid column with `overflow-hidden` (`packages/styleguide/src/SpecimenWeights.jsx`), so it has no width of its own; the master was never given the sheet's width. Its doc frames sit at 3465, off the ladder, beside a 1600 frame, and the block spills out of every `SpecimenSheet` that holds it.
- Measured live 2026-12-03 at `/sets/preview/specimen`: the code renders SpecimenWeights 3145 wide whatever the viewport (shrink-0, rows nowrap), so my cause line above was wrong and the master stays. His standing ruling (P7: wider only where a master forces it, with the reason) makes the 3465 frames the named exception, written into 06-page-setup row d. The section's third frame takes 3465 so the section has one width.
- **Acceptance:** `doc-frame-too-wide` 0 and 0 mixed-width sections on Styleguide; no `SpecimenSheet` instance wider than its frame.

### 7.3 — Rows d and f on the other pages — ✅ built 2026-12-03 (`doc-frame-tree` 0, `doc-no-labels` 0 on every page; 26 examples moved into their Specimens, 0 `In use` frames; 9 Content frames renamed; labels on 46 frames)
- Cause: only Atoms and util were ever brought to the whole setup. Read 2026-12-03: 26 doc frames are not Header, Specimen, Footer (an extra `In use` frame on Organisms 4 and Modules 9; a `Content` frame on all 9 of Sizes + effects; a Wrapper or component in place of Specimen on Molecules `2745:7323`, `2748:8123` and Styleguide `2173:11363`), and 46 frames with a variant set have no Annotation labels (Molecules 7, Organisms 15, Modules 6, Styleguide 7, Iconset 11).
- His ruling 2026-12-03 (dialog, "Into Specimen"): the `In use` examples move inside Specimen, below the masters. Written into 06-page-setup row d.
- **Acceptance:** `doc-frame-tree` 0 and `doc-no-labels` 0 on every page except `_trash`.

Not doc frames, left alone (his working sections): Styleguide `Set sheet template` and `Spread`; Organisms `markdown-page/document/<style>`.

## His steps
- ✅ Publish util (2026-12-03).
- His go for W3 and W7, then one publish of `❖ kol-ds-ui--library` (also closes LibraryKolboxBehindCode and LibraryWebsiteMetricsBehindCode), then remove the library's local `doc` collection.
