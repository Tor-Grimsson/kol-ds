# Plan — Type in the library: TG Rot on the page, styles in groups, one specimen

**Raised:** 2026-12-04, after he published the library. Points verbatim: P1 "typography doesnt have TG Rot." P2 "I dont understand styleguide ... this is all type componetns and this is all type componetns ... I only see redundancy. AND I would bet this is not based on 'code' or anything.." P3 "this should have groping? like article, site, reserarch, folio and workshop are all markdown styles, so they could be in the same folder called "markdown-something-bla"" P4 "sans mono and serif are just inter or tg rot?, jetbrains and malromur? to they can group?" P5 "card i think is catalog? dunoo..." P6 "then theres UI." P7 "then there is kolbox ?? I thought that was retired?" P8 "AND FUCKING FLOAT! thats supisios???"
**Status:** DRAFT.
**Shape:** W › phase › list.
**Laws carried:** code and Figma stay one-to-one, and Figma copies code, never chooses (LAW 21); a style is one ramp step + one weight + one font, never a size of its own; a retired name leaves both sides; page setup is the kol-figma skill's `PAGE-SETUP.md` and util's `↳ Template` page, whole (see The rulebook); nothing is deleted, what leaves a page goes to `_trash`; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## The rulebook (his word, 2026-12-04: "there exists a fucking rulebook on how figma files should look and template in util. skill in dotsfiles, agent and peer can alwasy ask dotfiles for help")

- How a Figma file looks is already written, once: the kol-figma skill (`~/.claude/skills/kol-figma/`, kept in dotfiles), with `PAGE-SETUP.md` and the LAW file beside it. Every phase here that touches a page follows it whole and invents no layout of its own.
- The template is the `↳ Template` page of `❖ kol-ds-ui--util` (`l0tvnukIzRz2TzVCfmJhav`). A new section or page is that template copied, never drawn fresh.
- The worker is the kol-figma-agent, which loads the skill before its first write. Every brief in this plan names the skill and the template, and restates neither.
- Where the rulebook does not answer something (for example where a `styleguide` section sits on Atoms), the agent or this session asks the dotfiles session through `/peer` and builds on the answer. It does not guess.
- Each Figma phase closes with the checklist a to g of `PAGE-SETUP.md` ticked beside the Template page, on top of its own acceptance line.

## Where it stands (read 2026-12-04)

The census is `_local/tmp/006-type-styles-census/census.md`. It covers six pages (Typography, Styleguide, Atoms, Molecules, Organisms, Modules); Cover, Identity, Iconset, Utilities, Colors, Sizes + effects, Sets and `_trash` were not scanned.

- Typography page: 4701 text nodes, 0 in TG Rot. `font-sets` has four columns, each a frame with a font mode set: Special Gothic, JetBrains Mono, Malromur, Inter. No column is set to TG Rot. `markdown-sets` is set to Inter as a whole.
- The variable `font/set/sans` is Special Gothic in all five modes, so a TG Rot column would still draw Special Gothic.
- Styleguide page: 20 masters. They are from code: each has a file of the same name in `packages/styleguide/src/` (`SpecimenRamp.jsx`, `SpecimenWeights.jsx` and so on). Only two say so in their description. The Typography page's sets are instances of these masters, so the two pages are master and use, but nothing on either page says that.
- The redundancy is real and it is in code too: `SpecimenRamp` and `SpecimenWeights` have the same children; `SpecimenRampSection` and `SpecimenWeightsSection` the same five row variants; three row components overlap; `SpecimenLive` is a second ramp. Three masters are placed nowhere (`SpecimenLive`, `SpecimenSampleGroup`, `SpecimenSpec`).
- Text styles: 386 in twelve folders. `sans`, `mono`, `serif` and `ui` are one ramp of 48 steps four times, differing only in font. `article`, `site`, `research`, `folio`, `workshop` are role lists with many exact copies. `workshop`, `card`, `float` and `kolbox` type their sizes in by hand.
- `kolbox`: 38 styles, 4 uses (Link, DividerLabel, Toast twice). In code the name retired on 2026-11-29: the roles are `.kol-ui-*` in `kol-type-ui-classes.css`. Figma's `ui` folder is something else, the ramp in Inter.
- `float`: real. 16 styles, 221 uses, and code has `kol-type-float-classes.css` (the `.kol-float-*` roles, Inter). One style, `float/menu-label`, is bound to nothing.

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

### 1.1 — The set variables follow the mode, and TG Rot gets its column (P1)

- `font/set/sans` and the other `font/set/*` rows take each mode's own value, copied from the mode's column in code (`kol-typography-modes.css`), so the sans set draws TG Rot in the TG Rot mode.
- `font-sets` gets a TG Rot column, first, built the same way as the other four (the same instances, the frame's mode set to TG Rot). The order matches the mode list.
- `markdown-sets` loses its Inter override, so the markdown sets draw the default.
- The unnamed `Frame 1` in the ui column, with its two hand-built `card` and `float` frames, is rebuilt as a named section of instances per the rulebook. `SpecimenSpread`'s single variant `Property 1=correct` loses the variant: a set of one is a plain component.
- Acceptance: 0 layers named `Frame` and 0 hand-built specimen frames on the page; 0 variant names starting `Property 1`; the page has five columns in mode order; text nodes resolving to TG Rot on the page is more than 0 and equals the count of narrow, compact and tight styled nodes in the TG Rot column and the markdown sets; `font/set/sans` differs between the TG Rot and Special Gothic modes; 0 missing fonts.

## W2 — Text styles in groups that match code

### 2.1 — Three groups, named as the docs already name them (P3, P4, P5, P6)

- The names exist: `docs/documentation/01-foundations/17-type-sets.md` has two tiers, "font sets" (`sans`, `mono`, `serif`, `ui`: the whole 48-step ramp in one font) and "markdown sets" (`article`, `site`, `research`, `folio`, `workshop`: the styles one `MarkdownPage` variant uses). The Typography page's two sections carry the same names. The style folders take them, so nothing is invented.
- `font-sets/` holds `font-sets/sans`, `font-sets/mono`, `font-sets/serif`, `font-sets/ui`. `markdown-sets/` holds the five reader sets.
- `roles/` holds the small role lists that belong to a surface: `roles/card`, `roles/float`, `roles/ui` (code's `.kol-ui-*`, today's `kolbox`). The doc says card and float are picks from the ui ramp; 2.3 makes that true by binding them to its steps.
- `17-type-sets.md` still says the sans set is Special Gothic; it takes TG Rot and the five modes in the same change.
- A rename keeps a style's id, so every node bound to it stays bound, here and in files that use the library.
- Acceptance: the style list shows three top folders and nothing else; the count of text nodes bound to a local style is the same before and after on every page (all fourteen scanned); 0 styles outside the three groups.

### 2.2 — `kolbox` becomes `roles/ui`, and the unused go (P7)

- The 2 `kolbox` styles in use (`kolbox/help`, `kolbox/help-medium`) are renamed to their `.kol-ui-*` role names under `roles/ui`. The other 36 have 0 uses on thirteen pages; once `_trash` is read, the ones still at 0 leave. A `.kol-ui-*` class in code with no style left gets one, bound to the ramp.
- The two loose frames named kolbox (Molecules `2364:10820`, Iconset `2614:1185`) are renamed to what they show. `sans/body-02` and `mono/utility/28` have 0 uses and no place in the 48 steps; they leave too if Modules confirms 0.
- The three weight bindings that point into `kol-color` are rebound to the typography collection.
- Out of scope, named so it is not lost: the two `kol-color` modes still called "kolbox dark" and "kolbox light". That is the theme name, a different thing, and already on his list.
- Acceptance: 0 text styles with `kolbox` in the name; every `roles/ui` style has a `.kol-ui-*` class of the same role in `kol-type-ui-classes.css`; 0 styles with 0 uses in the group.

### 2.3 — No hand-typed sizes, no exact copies (P8)

- Every style in `markdown/workshop`, `roles/card`, `roles/float` and `roles/ui` binds its size and line height to the ramp step that code reads for that class. Where code has no ramp step for a class, that class is listed, not guessed.
- Exact copies inside a folder (research's six T5, article and site's H1 group, mono/upper's three) are folded to one where code has one class, and kept where code has two.
- `float/menu-label` gets its bindings.
- Acceptance: 0 text styles with an unbound size or family; for each style, size, line height, weight and family equal the computed values of its code class (script, 0 differences); the list of classes with no ramp step is in the type ramp doc.

### 2.4 — Styles nobody uses, and styles from somewhere else

- `site`, `folio`, `serif` and today's `ui` are used only on the Typography page. After W0's whole count, each is checked against code: a folder whose classes a package still ships stays (the specimen is its one use for now); a folder code no longer has leaves.
- The file holds about 5,232 text nodes on 15 styles that come from another library: `workshop/caption` 1,828, `mono/L5` 1,250, `mono/U8` 606 (Colors only), `mono/L6` 445, `sans/heading-02` and `sans/heading-05` 380 each, `mono/L4` 70, `helper/10` 42, seven small ones. Nine of the 15 have a local style of the same name.
- The likely source is util: `sans/heading-02` and `-05` appear in equal numbers on every page, which is a page header. Doc parts come from util by rule, so text inside a util instance stays as it is. Only text that is the library's own content and sits on a remote style is rebound to the local style of the same name, and only where the values are equal.
- The six remote styles with no local twin (`helper/*`, `prose/*`, `mono/12`, `mono/14`, `mono/16`) are old names. Where they sit on library content, they take the current style code maps them to.
- P5, answered: `card` is not catalog. It is the type of the card components (`.kol-card-*` in `kol-type-roles.css`, 17 classes); the 7 Figma styles are checked against those 17 and the missing ones added.
- Acceptance: 0 text nodes outside a util instance bound to a style from another library; the source library is named in the census; every style folder has a code file it copies, named in the type ramp doc; `roles/card` has one style per `.kol-card-*` class.

## W3 — One specimen, in code and in Figma

### 3.1 — Say what the two pages are (P2)

- Every Styleguide master's description names its code file. The Styleguide page is the masters; the Typography page is those masters placed once per font. Each page's header line says so, in one sentence.
- Acceptance: 20 of 20 masters name a file that exists; both header lines are on the pages.

### 3.2 — Fold the copies (P2; ruled 2026-12-04: "ok as long as we cut this by million")

- Read 2026-12-04: the code components were written from the Figma masters (each file's comment names its master), 801 lines in 18 files, and their only users are the showcase (`showcase/src/sets/specimen.jsx` and the preview pages). No app and no other package uses them. So the fold breaks no consumer screen, and the count can drop hard.
- `SpecimenRamp` and `SpecimenWeights` differ by a surface, a padding and one column; they become one component (a ramp that can show the weights across), their two section and three row components become one each, and `SpecimenLive` folds into it. Code first in `packages/styleguide`, with the old names as retirement aliases on the ledger, then Figma follows.
- The three masters placed nowhere (`SpecimenLive`, `SpecimenSampleGroup`, `SpecimenSpec`) leave both sides unless the fold gives them a place.
- Acceptance: the specimen masters number 10 or fewer (20 today); 0 pairs of masters with the same child list; every retired name has a ledger row and still renders through its alias; the Typography page's node count per column drops and its captures show the same rows as before.

### 3.3 — The Styleguide page goes, the masters live by level (P2, 2026-12-04: "arent some of these ATOMS, shoudnt they live in ATOMS? why does styleguide break the convention??")

- The cause of the odd page: the library gave the kol-styleguide package a page of its own, while every other package's parts sit by level. The rows and cells are atoms, the sections molecules, the sheets organisms.
- After the fold each remaining master moves to its level page (Atoms, Molecules, Organisms) in a section named `styleguide`, built to `PAGE-SETUP.md`. The Styleguide page, then empty, goes to `_trash`.
- The Typography page stays the one place that shows type: one column per font mode, made of those masters.
- Acceptance: 0 component masters on a page named Styleguide; every specimen master sits on the page of its level; instance counts on Typography are unchanged by the move; the page list is one page shorter.

## W5 — What the font modes plan left open

### 5.0 — util's header styles still name Right Grotesk (the cause of "the Header title shows the old font")

- The page header in every file is util's Header, and its title sits on util's own `sans/heading-02` and `sans/heading-05` (and `workshop/section-title`), which are PP Right Grotesk. Accepting the library update in util changes nothing there: the font is in util's own styles.
- In `❖ kol-ds-ui--util` those three styles take TG Rot at the same cut the library's twins use, then util is published (his step) and the library accepts it.
- The 36 kolbox styles cannot leave while `_trash` uses them: 401 text nodes there. They are detached from the trash nodes first (the trash keeps its look, as plain text values), or the styles wait until he empties `_trash`. Proposal: detach.
- Acceptance: 0 text nodes in the library resolving to a Right Grotesk family, `_trash` aside; util's three styles equal the library's twins in family, style and size.

### 5.1 — In Figma

- `font/name` in the TG Rot column reads `TG Rot` while the family is `TG Rot Variable`; it takes the family name. The 198 sublayer nodes the last run left on `_trash` are listed for him, since emptying `_trash` is his.
- The Special Gothic column draws its three cuts at width 100 (code: 75, 81.7, 75). Special Gothic has no named narrow cuts, so this stays a written difference in the type ramp doc, not a fix.
- After util accepts the library update, the real Atoms Header title is measured against code.
- Acceptance: `font/name` equals the resolved family in all five modes; the Header title is within 2% of code in width.

### 5.2 — In code

- `showcase/src/blocks/type-scale.jsx` labels Inter text "Special Gothic"; the label reads the font it shows.
- The tracking tokens (`--kol-tracking-<size>`) are read by no class, so the Inter mode's tracking does nothing. The type classes read them.
- The hero wraps to two lines in the Inter, JetBrains Mono and Malromur modes, and in Special Gothic at 768; at 375 the top bar wordmark runs under the header icons in three modes. Both are one cause: a mode's wider font in a size chosen for TG Rot. Each mode sets the display and wordmark step it needs, from the ramp.
- Safari is run once over the default and the five modes, since the weight ranges were only measured in Chrome.
- Acceptance: 0 type classes with a hard-coded letter spacing where a tracking token exists; in every mode at 375, 768 and 1440 the hero is one line and the wordmark's box does not overlap the header icons (script); Safari's hero width is within 2% of Chrome's in every mode.

## W4 — Out

### 4.1 — Publish and record

- His step: publish the library. If 3.2 is ruled and built, kol-styleguide is published with the retirement rows.
- The type ramp doc and the Figma playbook take the new folder names.
- Acceptance: a second file that uses the library shows the three style groups after the update, with 0 detached styles.
