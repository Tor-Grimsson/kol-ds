# Plan — Type in the library: TG Rot on the page, styles in groups, one specimen

**Raised:** 2026-12-04, after he published the library. Points verbatim: P1 "typography doesnt have TG Rot." P2 "I dont understand styleguide ... this is all type componetns and this is all type componetns ... I only see redundancy. AND I would bet this is not based on 'code' or anything.." P3 "this should have groping? like article, site, reserarch, folio and workshop are all markdown styles, so they could be in the same folder called "markdown-something-bla"" P4 "sans mono and serif are just inter or tg rot?, jetbrains and malromur? to they can group?" P5 "card i think is catalog? dunoo..." P6 "then theres UI." P7 "then there is kolbox ?? I thought that was retired?" P8 "AND FUCKING FLOAT! thats supisios???"
**Status:** BUILT 2026-12-05. What this plan left open was carried into `plan-2026-12-05-closing-type-float-tickets.md` and built there (the sans set, the ui roles on the sans, `help-medium`, the Iconset kolbox frame, the theme weight variables), or closed by his word (the hero at 375 stays two lines; `font/name` stays the short name); kol-styleguide 0.32.0 and kol-theme 0.252.0 published 2026-12-05. **Open, by name:** the Figma library publish, accepting it in util (which also brings util's Header onto the current style names, 5.0 and 5.1) and removing the empty Styleguide page (his clicks in Figma); the `list-no-gap` exemption for `SpecimenSample`, PARKED (his file in dotfiles; closing plan 4.3).
**Shape:** W › phase › list.
**Laws carried:** code and Figma stay one-to-one, and Figma copies code, never chooses (LAW 21); a style is one ramp step + one weight + one font, never a size of its own; a retired name leaves both sides; page setup is the kol-figma skill's `PAGE-SETUP.md` and util's `↳ Template` page, whole (see The rulebook); nothing is deleted, what leaves a page goes to `_trash`; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## The rulebook (his word, 2026-12-04: "there exists a fucking rulebook on how figma files should look and template in util. skill in dotsfiles, agent and peer can alwasy ask dotfiles for help")

- How a Figma file looks is already written, once: the kol-figma skill (`~/.claude/skills/kol-figma/`, kept in dotfiles), with `PAGE-SETUP.md` and the LAW file beside it. Every phase here that touches a page follows it whole and invents no layout of its own.
- The template is the `↳ Template` page of `❖ kol-ds-ui--util` (`l0tvnukIzRz2TzVCfmJhav`). A new section or page is that template copied, never drawn fresh.
- The worker is the kol-figma-agent, which loads the skill before its first write. Every brief in this plan names the skill and the template, and restates neither.
- Where the rulebook does not answer something (for example where a `styleguide` section sits on Atoms), the agent or this session asks the dotfiles session through `/peer` and builds on the answer. It does not guess.
- Each Figma phase closes with the checklist a to g of `PAGE-SETUP.md` ticked beside the Template page, on top of its own acceptance line.
- **Changed 2026-12-04 22:04 (his ruling in dotfiles, law 24 rewritten: "I never meant for those to be laws. I only really meant to explain structure of figma files, not dictate its content").** `PAGE-SETUP.md` is a guide with defaults. A phase follows the defaults unless the content needs something else, and names each departure in one line in its report. The a to g checklist is gone; the audit warns on layout departures. Still without exception: util parts, never local copies (law 23), and doc colours bound to util's `doc` collection. "Whole" and "never drawn fresh" above read with this.

## Where it stands (read 2026-12-04)

The census is `_local/retired/412-figma-work/006-type-styles-census/census.md`. It covers six pages (Typography, Styleguide, Atoms, Molecules, Organisms, Modules); Cover, Identity, Iconset, Utilities, Colors, Sizes + effects, Sets and `_trash` were not scanned.

- Typography page: 4701 text nodes, 0 in TG Rot. `font-sets` has four columns, each a frame with a font mode set: Special Gothic, JetBrains Mono, Malromur, Inter. No column is set to TG Rot. `markdown-sets` is set to Inter as a whole.
- The variable `font/set/sans` is Special Gothic in all five modes, so a TG Rot column would still draw Special Gothic.
- Styleguide page: 20 masters. They are from code: each has a file of the same name in `packages/styleguide/src/` (`SpecimenRamp.jsx`, `SpecimenWeights.jsx` and so on). Only two say so in their description. The Typography page's sets are instances of these masters, so the two pages are master and use, but nothing on either page says that.
- The redundancy is real and it is in code too: `SpecimenRamp` and `SpecimenWeights` have the same children; `SpecimenRampSection` and `SpecimenWeightsSection` the same five row variants; three row components overlap; `SpecimenLive` is a second ramp. Three masters are placed nowhere (`SpecimenLive`, `SpecimenSampleGroup`, `SpecimenSpec`).
- Text styles: 386 in twelve folders. `sans`, `mono`, `serif` and `ui` are one ramp of 48 steps four times, differing only in font. `article`, `site`, `research`, `folio`, `workshop` are role lists with many exact copies. `workshop`, `card`, `float` and `kolbox` type their sizes in by hand.
- `kolbox`: 38 styles, 4 uses (Link, DividerLabel, Toast twice). In code the name retired on 2026-11-29: the roles are `.kol-ui-*` in `kol-type-ui-classes.css`. Figma's `ui` folder is something else, the ramp in Inter.
- `float`: real. 16 styles, 221 uses, and code has `kol-type-float-classes.css` (the `.kol-float-*` roles, Inter). One style, `float/menu-label`, is bound to nothing.

- **Float, corrected 2026-12-04 (his go: "retire float yes").** The line above read the code and called float real. He ruled float out on 2026-11-24; the code fold (W4 of `plan-2026-12-03-util-off-kolbox.md`) was parked and never ran, which is why Figma still had it to copy. The fold runs now, in code first; the 16 `roles/float` styles and the float masters leave Figma after it. Float the behaviour (`FloatModule`, the float Rail shell) is not the style and is ruled on by name.

## The cause

The font modes were added to the collection, but the things that show type were built before modes existed: the specimen page hard-wires one font per column, the "sans" set variable hard-wires one font for every mode, and the style folders were added one feature at a time with no group above them. So a new default font reaches the components and never reaches the page that is meant to show it.

## W0 — The count is whole before anything moves

### 0.1 — Finish the census — ✅ read 2026-12-04

- Third read, all five missing points done (census sections B1b to B5). One gap: `mono/utility/28` use inside `_trash` is not counted, and the Code Connect read for master `2219:53586` timed out.
- Remote styles: 16, not 15. Ten reach the file only inside util's doc parts (Header, Footer, Annotation, Swatch, Role row, Token row, Section label, Contents row); the source file is likely util, not proven, since the plugin API gives no file for a style. Six sit on the library's own layers: `helper/10`, `helper/14-upper`, `mono/12`, `prose/label`, `prose/p`, `prose/h3`, 66 uses, on Organisms and Modules only.
- Of 8 remote styles with a local twin, five are equal (`mono/L4`, `L5`, `L6`, `U8`, `workshop/caption`). Three differ in family: `sans/heading-02`, `sans/heading-05`, `workshop/section-title` are PP Right Grotesk in the remote and TG Rot here. Every page header title in the library still draws Right Grotesk because of it.
- Code Connect: 0 of 19 specimen masters have a mapping of their own.
- `_trash`: all the kolbox is there (526 nodes, 61 components, 401 text nodes on kolbox styles), plus 623 specimen instances and 17 empty frames. So the 36 unused kolbox styles are used only by trash.

- Second read, 2026-12-04 01:31: thirteen of fourteen pages are counted. Still missing, stopped twice by Figma's tool limit: the `_trash` page (too large for one read, so it is read section by section), per-style counts on Modules, Code Connect per specimen master, the source library of the remote styles, and whether each remote style equals the local style of the same name.
- Those five are read before any phase that removes or rebinds a style. The census file is completed in place.
- Found: no specimen instance on any of the eight extra pages. The "kolbox" layer on Molecules is a loose frame, `2364:10820`, named "Row", a middot, "kolbox", in "Rows", in no component; Iconset has a frame "kolbox" in "Editor" (`2614:1185`). Both names go (the middot too) in 2.2.
- Acceptance: the census lists all fourteen pages with a count each; every local text style has a use count over the whole file; every specimen master has a whole-file instance count and a yes or no for Code Connect.

## W1 — The Typography page shows every mode

### 1.1 — The set variables follow the mode, and TG Rot gets its column (P1) — ✅ built 2026-12-04

- `font/set/sans` and the other `font/set/*` rows take each mode's own value, copied from the mode's column in code (`kol-typography-modes.css`), so the sans set draws TG Rot in the TG Rot mode.
- `font-sets` gets a TG Rot column, first, built the same way as the other four (the same instances, the frame's mode set to TG Rot). The order matches the mode list.
- `markdown-sets` loses its Inter override, so the markdown sets draw the default.
- The unnamed `Frame 1` in the ui column, with its two hand-built `card` and `float` frames, is rebuilt as a named section of instances per the rulebook. `SpecimenSpread`'s single variant `Property 1=correct` loses the variant: a set of one is a plain component.
- Acceptance: 0 layers named `Frame` and 0 hand-built specimen frames on the page; 0 variant names starting `Property 1`; the page has five columns in mode order; text nodes resolving to TG Rot on the page is more than 0 and equals the count of narrow, compact and tight styled nodes in the TG Rot column and the markdown sets; `font/set/sans` differs between the TG Rot and Special Gothic modes; 0 missing fonts.

- **Run 2026-12-04, not closed.** Built: the TG Rot column (`2975:16571`), the markdown override cleared, card and float as a section (`2975:17364`), `SpecimenSpread` a plain component. Measured: 0 `Frame` names, 0 `Property 1`, five columns in mode order, 0 missing fonts of 5069.
- **Held, needs his ruling:** the first bullet is wrong about code. The sans set's 48 classes read `--kol-font-family-sans-gothic`, which is Special Gothic and which no mode changes, so there is no per-mode column to copy and `font/set/sans` was left alone. Code changes first, then Figma copies it.
- **The TG Rot count line was written wrong:** 1814 nodes draw TG Rot, 49 through the narrow, compact and tight styles and 1765 through `font/family` and the pair variables, all expected. The line should read: every node drawing TG Rot traces to a TG Rot row of the census.
- **Page setup still fails on `font-sets` and `markdown-sets`** (there before this run): lowercase names, no doc frames, columns 3976 to 6304 wide, a raw white 8% fill. The rulebook does not say how a per-mode column maps onto Header, Specimen and Footer, or whether a column may pass 2400: asked of dotfiles.
- **Dotfiles answered 2026-12-04.** From `PAGE-SETUP.md`: the sections are `Font sets` and `Markdown sets` (row b, no exception for matching a doc's names); a column wraps inside 2400 (rows d and e: the wider exception is one single master too wide by itself, and every doc frame in a section takes the same width, row c); the fill is util `doc/section` with the dashed `doc/annotation` stroke (rows e and g). Not written, dotfiles' reading and not a rule: one doc frame per font mode (util Header, Specimen, Footer) with the typography mode set on that doc frame.
- **Second run 2026-12-04: page setup passes.** `Font sets` (`2665:45494`), `Card and float` and `Markdown sets` (`2665:45495`) pass a to g; 12 doc frames, each 2400 wide, each Header, Specimen, Footer; instances per column equal before and after (moved, none rebuilt); full page audit 0 errors, 0 warnings; 0 `Frame` names, 0 grouping frames; 0 missing fonts of 5139. TG Rot nodes 1826: the 1814 plus 12 util Header Title and Intro nodes. The old `font-sets` and `markdown-sets` frames are in `_trash` (`2264:37848`, `2267:36474`). Captures: `_local/trash/_media/008-typography-page-setup/figma/`.
- **Still open for 1.1 to close:** `font/set/sans` (his ruling). For his eye: the Header intro and breadcrumb wording on the new doc frames is the worker's.

## W2 — Text styles in groups that match code

### 2.1 — Three groups, named as the docs already name them (P3, P4, P5, P6) — ✅ built 2026-12-04

- The names exist: `docs/documentation/01-foundations/17-type-sets.md` has two tiers, "font sets" (`sans`, `mono`, `serif`, `ui`: the whole 48-step ramp in one font) and "markdown sets" (`article`, `site`, `research`, `folio`, `workshop`: the styles one `MarkdownPage` variant uses). The Typography page's two sections carry the same names. The style folders take them, so nothing is invented.
- `font-sets/` holds `font-sets/sans`, `font-sets/mono`, `font-sets/serif`, `font-sets/ui`. `markdown-sets/` holds the five reader sets.
- `roles/` holds the small role lists that belong to a surface: `roles/card`, `roles/float`, `roles/ui` (code's `.kol-ui-*`, today's `kolbox`). The doc says card and float are picks from the ui ramp; 2.3 makes that true by binding them to its steps.
- `17-type-sets.md` still says the sans set is Special Gothic; it takes TG Rot and the five modes in the same change.
- A rename keeps a style's id, so every node bound to it stays bound, here and in files that use the library.
- Acceptance: the style list shows three top folders and nothing else; the count of text nodes bound to a local style is the same before and after on every page (all fourteen scanned); 0 styles outside the three groups.
- **Built in Figma 2026-12-04.** 386 styles before and after; three top folders and nothing outside: `font-sets` 209 (sans 59, mono 54, serif 48, ui 48), `markdown-sets` 116 (article 32, site 10, research 28, folio 34, workshop 12), `roles` 61 (card 7, float 16, ui 38). Bound text nodes equal before and after on 14 of 14 pages; 12 sample ids held; 0 missing fonts.
- **Open:** `17-type-sets.md` still says the sans set is Special Gothic, which is what code does until the sans set ruling; 260 text nodes on Typography print an old style path as text.

### 2.2 — `kolbox` becomes `roles/ui`, and the unused go (P7) — ✅ built 2026-12-05

- The 2 `kolbox` styles in use (`kolbox/help`, `kolbox/help-medium`) are renamed to their `.kol-ui-*` role names under `roles/ui`. The other 36 have 0 uses on thirteen pages; once `_trash` is read, the ones still at 0 leave. A `.kol-ui-*` class in code with no style left gets one, bound to the ramp.
- The two loose frames named kolbox (Molecules `2364:10820`, Iconset `2614:1185`) are renamed to what they show. `sans/body-02` and `mono/utility/28` have 0 uses and no place in the 48 steps; they leave too if Modules confirms 0.
- The three weight bindings that point into `kol-color` are rebound to the typography collection.
- Out of scope, named so it is not lost: the two `kol-color` modes still called "kolbox dark" and "kolbox light". That is the theme name, a different thing, and already on his list.
- Acceptance: 0 text styles with `kolbox` in the name; every `roles/ui` style has a `.kol-ui-*` class of the same role in `kol-type-ui-classes.css`; 0 styles with 0 uses in the group.
- **Run 2026-12-04, not closed. No style removed or detached (held for his word: a style cannot go to `_trash`).** 0 styles with `kolbox` in the name; 386 styles; Molecules `2364:10820` is now "Row default".
- **This phase's text was wrong in three places.** (1) The weight bindings into `kol-color` are 5, not 3 (`title-weight` on title, rail-title and section; `label-weight` on label; `row-weight` on row), and they are numbers that change by theme mode (550 and 450 in kolbox dark, as `packages/theme/kol-color.css:243` sets). The typography collection holds only weight names as text, so rebinding would drop the dark weights: held. (2) Iconset `2614:1185` "kolbox" copies the code folder `packages/icons/src/kol-icon-set-editor/kolbox`; the folder is renamed in code first: held. (3) `roles/ui/help` already equals `.kol-ui-help`; `roles/ui/help-medium` (11/500/15) equals no class.
- **All 11 `.kol-ui-*` classes have a style.** Seven equal code; four differ and go to 2.3: document (line height 18, code 22), section and label (size 12, code 11), row (12/17, code 11/16).
- **For his word, the removal list:** 36 of 38 `roles/ui` styles have 0 live uses. In `_trash` only: label 42, value 78, meta 76, menu 51, row 21, hint 14, section 14, document 4, search-title 2, modal-title 2, caption 1, rail-title 1, description 1. Used nowhere at all: title, body, brand, action, caption-medium, time and the 15 `mobile/*`. Also used nowhere: `font-sets/sans/body-02`, `font-sets/mono/utility/28`.
- **Found:** the 260 path labels on Typography are instance overrides of a TableCell label; code prints the class name there (`kol-sans-heading-01`), not a style path. The annotations "Row float" and "Row default" on Molecules both label `variant=default` members and their text is stale. 4 layers on Colors carry the theme mode names "kolbox dark/light" (out of scope).

### 2.3 — No hand-typed sizes, no exact copies (P8) — ✅ built 2026-12-05

- Every style in `markdown/workshop`, `roles/card`, `roles/float` and `roles/ui` binds its size and line height to the ramp step that code reads for that class. Where code has no ramp step for a class, that class is listed, not guessed.
- Exact copies inside a folder (research's six T5, article and site's H1 group, mono/upper's three) are folded to one where code has one class, and kept where code has two.
- `float/menu-label` gets its bindings.
- Acceptance: 0 text styles with an unbound size or family; for each style, size, line height, weight and family equal the computed values of its code class (script, 0 differences); the list of classes with no ramp step is in the type ramp doc.
- **Run 2026-12-04.** 12 styles changed, before values in `_local/trash/009-style-bindings/before.json`. Against code on size, line height, weight and family, over the 46 styles that have a class: 10 differed before, 0 value differences after. Workshop's heading, section-title, lede and body and the three float buttons are bound to the variable code reads (values already equal). `roles/ui` document, section, label and row took code's values (0 live uses). 386 styles; bound-node counts equal on 14 pages; 0 missing fonts.
- **Seen change, for his eye:** `roles/float/menu-label` went from Inter 11 to JetBrains Mono Medium 12 uppercase, copied from `.kol-menu-panel .kol-menu-label`, the only menu label rule in code.
- **This phase's first line cannot be met as written.** Most classes in these four sets write raw sizes in the CSS, so there is no ramp variable to bind; the list is in `15-type-ramp.md` § Classes with no ramp step. Whether those classes move onto ramp steps is a code change and his ruling.
- **Held:** 8 `roles/ui` styles read `font/set/ui` where code reads `--kol-font-family-sans`. Both give Inter today; they part ways once a mode changes sans. Goes with the sans set ruling.
- **No code class, untouched (27):** `roles/ui` action, caption, caption-medium, menu, description, help-medium, modal-title, search-title, hint, time and the 17 `mobile/*`.
- **Exact copies, none folded:** card/kicker and card/eyebrow (code: kicker is the deprecated alias of eyebrow; kicker 5 live uses, eyebrow 0); article/body and article/list-item (42 and 94 live uses); nine groups in article, site, research and folio with 0 live uses. The markdown groups are not yet matched to their code classes.

### 2.4 — Styles nobody uses, and styles from somewhere else — ✅ built 2026-12-04

- `site`, `folio`, `serif` and today's `ui` are used only on the Typography page. After W0's whole count, each is checked against code: a folder whose classes a package still ships stays (the specimen is its one use for now); a folder code no longer has leaves.
- The file holds about 5,232 text nodes on 15 styles that come from another library: `workshop/caption` 1,828, `mono/L5` 1,250, `mono/U8` 606 (Colors only), `mono/L6` 445, `sans/heading-02` and `sans/heading-05` 380 each, `mono/L4` 70, `helper/10` 42, seven small ones. Nine of the 15 have a local style of the same name.
- The likely source is util: `sans/heading-02` and `-05` appear in equal numbers on every page, which is a page header. Doc parts come from util by rule, so text inside a util instance stays as it is. Only text that is the library's own content and sits on a remote style is rebound to the local style of the same name, and only where the values are equal.
- The six remote styles with no local twin (`helper/*`, `prose/*`, `mono/12`, `mono/14`, `mono/16`) are old names. Where they sit on library content, they take the current style code maps them to.
- P5, answered: `card` is not catalog. It is the type of the card components (`.kol-card-*` in `kol-type-roles.css`, 17 classes); the 7 Figma styles are checked against those 17 and the missing ones added.
- Acceptance: 0 text nodes outside a util instance bound to a style from another library; the source library is named in the census; every style folder has a code file it copies, named in the type ramp doc; `roles/card` has one style per `.kol-card-*` class.
- **Read 2026-12-04, nothing written: most of this phase was already true or was wrong.** Remote styles today are 6 on 448 text nodes, not 15 on 5,232 (the library's own styles coming back through util's doc parts under their old names). 446 sit inside util instances on Atoms and clear when util accepts the library update. On the library's own layers: 2, both `helper/14-upper`, "RECENT" `1475:29596` and "SAVED" `1475:29597` in PageShell phone on Modules.
- **Open, his ruling:** those two draw `.kol-helper-14` in code (mono 14/14, weight 500, tracking 0.06em, no uppercase) and no local style equals it (`font-sets/mono/U5` is Regular). Either a local `helper/14` style is added, or he names the style that stands for the helper classes.
- **`roles/card` was already whole.** Code has 6 `.kol-card-*` type classes plus `.kol-eyebrow`, not 17 (the rest are layout classes); the 7 styles equal code. `kicker` is a deprecated alias of eyebrow.
- **A code file for each Typography-only folder:** `markdown-sets/site` is `.kol-prose-*` in `kol-typography.css` plus mono helpers; `markdown-sets/folio` is `.kol-reader-*` in `kol-type-reader-classes.css` (the Figma folder still has the old name, alias until 2026-12-29); `font-sets/serif` is the Malromur mode and `font-sets/ui` the Inter mode in `kol-typography-modes.css`.

## W3 — One specimen, in code and in Figma

### 3.1 — Say what the two pages are (P2) — ✅ built 2026-12-04

- Every Styleguide master's description names its code file. The Styleguide page is the masters; the Typography page is those masters placed once per font. Each page's header line says so, in one sentence.
- Acceptance: 20 of 20 masters name a file that exists; both header lines are on the pages.

### 3.2 — Fold the copies (P2; ruled 2026-12-04: "ok as long as we cut this by million") — ✅ built 2026-12-04

- Read 2026-12-04: the code components were written from the Figma masters (each file's comment names its master), 801 lines in 18 files, and their only users are the showcase (`showcase/src/sets/specimen.jsx` and the preview pages). No app and no other package uses them. So the fold breaks no consumer screen, and the count can drop hard.
- `SpecimenRamp` and `SpecimenWeights` differ by a surface, a padding and one column; they become one component (a ramp that can show the weights across), their two section and three row components become one each, and `SpecimenLive` folds into it. Code first in `packages/styleguide`, with the old names as retirement aliases on the ledger, then Figma follows.
- The three masters placed nowhere (`SpecimenLive`, `SpecimenSampleGroup`, `SpecimenSpec`) leave both sides unless the fold gives them a place.
- Acceptance: the specimen masters number 10 or fewer (20 today); 0 pairs of masters with the same child list; every retired name has a ledger row and still renders through its alias; the Typography page's node count per column drops and its captures show the same rows as before.
- **Code side built 2026-12-04, Figma side not started.** 18 files and 801 lines became 10 files and 650 lines plus `specimenAliases.jsx` (46 lines). The ten: `SpecimenRamp`, `SpecimenRampSection`, `SpecimenRampRow`, `SpecimenSample`, `SpecimenFooterGroup`, `SpecimenFontSheet`, `SpecimenHeader`, `SpecimenSheet`, `SpecimenDisplay`, `SpecimenFontCard`. Eight aliases, each with a ledger row (`validate:retirements` passes) and each rendering (`_local/trash/007-specimen-fold/alias-check.mjs`). `/sets/preview/specimen` is the same before and after: 2,281 text elements, same order and heights. The old files are in `_local/retired/131-specimen-fold/`. kol-styleguide needs a minor bump, not published.
- **Map for Figma:** `SpecimenWeights` is `SpecimenRamp weights=true`; `SpecimenWeightsSection` is `SpecimenRampSection weights=true`; `SpecimenWeightsRow` is `SpecimenRampRow weights=true`; `SpecimenLive` is `SpecimenRamp rows` with `SpecimenRampRow typeClass` rows; `SpecimenSpec` is `SpecimenSample meta`; `SpecimenSampleGroup` is no component, a column of samples; `SpecimenNote` is `SpecimenFooterGroup notes`; `SpecimenFontFace` is `SpecimenFontSheet faces showFaces`. Every switch is a plain on or off property.
- **For his eye:** the worker folded two more than the plan named (`SpecimenNote`, `SpecimenFontFace`) to reach ten; the `SpecimenLive` alias no longer prints the typeface, width and weight lines; `SpecimenSpec` had users the plan missed (the type-scale block, a workbench story, kol-foundry's `TypeSpecCard` and `TypeSpecimenLive`), all still rendering through the alias.
- **`pnpm validate` measured before and after this run:** 24 of 40 gates red before (528 violations), 24 of 40 after (527). The red is older than this plan.
- **Figma side run 2026-12-04, not closed: 13 masters, the line says 10 or fewer.** 20 before. Weights, WeightsSection and WeightsRow merged into Ramp, RampSection and RampRow as `weights` true or false variants with ids kept (209 Styleguide instances followed, no swap); Spec is `SpecimenSample meta=true`. In `_trash`: the emptied Weights section and the doc frames of Spec, SampleGroup, Live and LiveRow. 0 pairs with the same child list; 13 of 13 descriptions name a file that exists (3.1 met, header lines written). Typography: instances per doc frame equal, text equal in 12 of 12, 0 missing fonts.
- **The three over ten, Figma's and not code's:** `SpecimenNote` (the repeated row of FooterGroup; Figma cannot repeat a row inside one master), `SpecimenFontFace` (folding it detaches 15 placed faces with their overrides: held), `SpecimenSpread` (placed 10 times, comes from `showcase/src/sets/specimen.jsx`, not a package component).
- **Open:** audit error `list-no-gap` on SpecimenSample `meta` (hairline rows with no gap, as code draws them, the same case as the exempted SpecimenSpec). The exemption lives in the kol-figma skill's `audit.js` in dotfiles; the worker's edit there was refused and it is his to add. One departure from the page guide: the Ramp doc frame is 3465 wide because `weights=true` is 3337 wide in code. After captures exist for TG Rot and article only.

### 3.3 — The Styleguide page goes, the masters live by level (P2, 2026-12-04: "arent some of these ATOMS, shoudnt they live in ATOMS? why does styleguide break the convention??") — ✅ built 2026-12-04 (removing the empty page is his)

- The cause of the odd page: the library gave the kol-styleguide package a page of its own, while every other package's parts sit by level. The rows and cells are atoms, the sections molecules, the sheets organisms.
- After the fold each remaining master moves to its level page (Atoms, Molecules, Organisms) in a section named `styleguide`, built to `PAGE-SETUP.md`. The Styleguide page, then empty, goes to `_trash`.
- The Typography page stays the one place that shows type: one column per font mode, made of those masters.
- Acceptance: 0 component masters on a page named Styleguide; every specimen master sits on the page of its level; instance counts on Typography are unchanged by the move; the page list is one page shorter.

- **Run 2026-12-04, not closed: 12 of 13 masters moved, the page still holds one.** Moved across pages, keys held (5 checked): Atoms `Styleguide` `2995:11807` (Sample, FontCard, RampRow); Molecules `2995:19906` (Header, FooterGroup, Note, Display, RampSection); Organisms `2995:30808` (Sheet, FontSheet, FontFace, Ramp). Typography instances per doc frame equal, 0 unlinked, text equal in 12 of 12, 0 missing fonts. The four emptied Styleguide sections are in `_trash`.
- **Left on the Styleguide page:** `SpecimenSpread` (the Sets page holds no masters) and `Set sheet template` (6 SpecimenSheet instances, no master). Spread goes to Organisms' `Styleguide` section (decided 2026-12-04: it is a composition of sheets, and Sets is not a master page); the template waits on his word. The page is his to remove once empty.

## W5 — What the font modes plan left open

### 5.0 — util's header styles still name Right Grotesk (the cause of "the Header title shows the old font") — ✅ built 2026-12-04 (nothing to change in util)

- The page header in every file is util's Header, and its title sits on util's own `sans/heading-02` and `sans/heading-05` (and `workshop/section-title`), which are PP Right Grotesk. Accepting the library update in util changes nothing there: the font is in util's own styles.
- In `❖ kol-ds-ui--util` those three styles take TG Rot at the same cut the library's twins use, then util is published (his step) and the library accepts it.
- The 36 kolbox styles cannot leave while `_trash` uses them: 401 text nodes there. They are detached from the trash nodes first (the trash keeps its look, as plain text values), or the styles wait until he empties `_trash`. Proposal: detach.
- Acceptance: 0 text nodes in the library resolving to a Right Grotesk family, `_trash` aside; util's three styles equal the library's twins in family, style and size.

- **Read 2026-12-04: this phase's premise was wrong, nothing changed in util.** Util has 0 local text styles. Its Header uses the library's own styles remotely, and they already resolve to TG Rot Variable (Title Medium SemiCondensed 40, Intro Medium 20), equal to the library's twins; `workshop/section-title` is not used in util. The old style names there mean util has not accepted the library's latest update: his step, no edit needed.
- **Right Grotesk left in util:** 35 unstyled text nodes with a literal PP Right Grotesk Narrow or Compact Medium, all on the Cover (Cover page `32:2`, 5 nodes; the Cover component set `31:292`, 30 nodes). Listed, not changed. This is the Cover relink, W3 of `plan-2026-12-03-util-off-kolbox.md`.

### 5.1 — In Figma — ✅ built 2026-12-05 (`font/name` closed by his word)

- **Read 2026-12-04, nothing changed.** `font/name` against the resolved family: TG Rot is `TG Rot` against `TG Rot Variable`, Malromur is `TG Malromur` against `TG Malromur Variable`, the other three are equal. Two modes drop "Variable", so the name reads as the face's plain name on purpose, not a slip: the first bullet below is held for his word. The "198 sublayer nodes" could not be found by that count on `_trash`.

- `font/name` in the TG Rot column reads `TG Rot` while the family is `TG Rot Variable`; it takes the family name. The 198 sublayer nodes the last run left on `_trash` are listed for him, since emptying `_trash` is his.
- The Special Gothic column draws its three cuts at width 100 (code: 75, 81.7, 75). Special Gothic has no named narrow cuts, so this stays a written difference in the type ramp doc, not a fix.
- After util accepts the library update, the real Atoms Header title is measured against code.
- Acceptance: `font/name` equals the resolved family in all five modes; the Header title is within 2% of code in width.

### 5.2 — In code — ✅ built 2026-12-05 (the hero at 375 closed by his word)

- `showcase/src/blocks/type-scale.jsx` labels Inter text "Special Gothic"; the label reads the font it shows.
- The tracking tokens (`--kol-tracking-<size>`) are read by no class, so the Inter mode's tracking does nothing. The type classes read them.
- The hero wraps to two lines in the Inter, JetBrains Mono and Malromur modes, and in Special Gothic at 768; at 375 the top bar wordmark runs under the header icons in three modes. Both are one cause: a mode's wider font in a size chosen for TG Rot. Each mode sets the display and wordmark step it needs, from the ramp.
- Safari is run once over the default and the five modes, since the weight ranges were only measured in Chrome.
- Acceptance: 0 type classes with a hard-coded letter spacing where a tracking token exists; in every mode at 375, 768 and 1440 the hero is one line and the wordmark's box does not overlap the header icons (script); Safari's hero width is within 2% of Chrome's in every mode.

- **Run 2026-12-04, built, not closed.** Tracking: 15 letter spacings read the token, 0 hard-coded where one exists (`_local/retired/414-type-measurements/007-type-modes-w52/check-tracking.mjs`). Wordmark and header icons: 0 overlaps in 15 cases. WebKit against Chromium hero width: 0.0% in 15 cases (Playwright WebKit, not real Safari). The type-scale label reads the font it shows. Each mode sets its display-01 step per breakpoint and its wordmark step below 768, ramp steps only. kol-theme needs a minor bump, not published.
- **Open:** the hero is two lines at 375 in every mode, the default included (so is ui.kolkrabbi.io); the worker held it at "no more lines than the default". One line at 375 needs H3 40 for the default and H5 32 for Special Gothic, and no Display or Heading step fits Inter, JetBrains Mono or Malromur. His ruling: is two lines at 375 the rule, or does the hero drop to a text step there.
- **Open:** `kol-sans-display-*` and `kol-sans-heading-*` set no letter spacing, so the Inter hero still gets no tracking.
- **Open:** `pnpm validate` is red, 24 of 40 gates, 527 violations, same counts before and after the docs edit; no violation names a line of this run, but the state before the run was not measured.

## Run of 2026-12-04 night, on his go ("go on all of this")

- **Sans set follows the mode (closes 1.1's held line).** Code: `--kol-font-family-sans-gothic` is TG Rot by default and each mode's own font (`kol-typography.css:132`, `kol-typography-modes.css` 77, 86, 102, 111); measured in Chrome on `.kol-sans-h1`. Figma: `font/set/sans` is TG Rot Variable, Special Gothic, Inter, JetBrains Mono, TG Malromur Variable; the TG Rot doc frame's 54 sans nodes moved from Special Gothic to TG Rot at width 100, 0 left on Special Gothic. Follow-up, not done: the `-gothic` token and file name is now wrong.
- **Float is `app` (his ruling).** Code: the float style's 12 type classes and 23 tokens are `kol-app-*`, old names aliased until 2027-01-03, originals in `_local/retired/132-float-fold/`; the parts that float over the page kept their names. Figma: the 16 `roles/float` styles are `roles/app/<role>`, ids kept. Held: their family still binds `font/float` (Inter in every mode; no sans variable is Inter in every mode), and the `float/*` variables whose token moved are listed, not renamed.
- **Styles removed: 27** (`font-sets/mono/utility/28`, nine `roles/ui` with no class, the 17 `roles/ui/mobile/*`); 22 `_trash` nodes unbound first with no change of look. `font-sets/sans/body-02` stays: code has `.kol-sans-body-02`. Snapshot of all 386 before: `_local/trash/012-figma-styles-run/styles-before.json`. Count now 360.
- **`.kol-helper-14` has a style:** `font-sets/mono/utility/14`; "RECENT" and "SAVED" on Modules use it; 0 own-layer nodes on a remote style.
- **Typography labels:** 92 print the code class, 168 print their live style path (no class in code for those).
- **Styleguide page is empty** (`Set sheet template` in `_trash`); removing the page is his. SectionText's stale "Row float" annotation is in `_trash`.
- **Audit at the end:** Typography and Modules 0 errors; 0 missing fonts on 21 pages; Atoms, Molecules and Organisms carry errors on masters this plan did not touch (listed in the worker's playbook entry 2026-12-05 00:08).
- **Still open:** hero two lines at 375 (5.2); `font/name` (5.1); the 8 or 9 `roles/ui` styles on `font/set/ui`; `help-medium` has no class; `list-no-gap` exemption for SpecimenSample (his file); the Iconset "kolbox" frame and the 5 theme weight bindings (2.2).

## W4 — Out

### 4.1 — Publish and record — ✅ built 2026-12-05 (kol-styleguide 0.32.0 published; the library publish is his; read 2026-12-05: `15-type-ramp.md` does not yet name the `font-sets`, `markdown-sets` and `roles` folders)

- His step: publish the library. If 3.2 is ruled and built, kol-styleguide is published with the retirement rows.
- The type ramp doc and the Figma playbook take the new folder names.
- Acceptance: a second file that uses the library shows the three style groups after the update, with 0 detached styles.
