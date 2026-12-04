# Plan — Figma equals the code: icons, today's components, the variable collections; the file solid

**Raised:** 2026-12-03, him. Points verbatim: P1 *"we need a solid version of file and folder"*, with one picture of a solid folder (`_tmp/2026-12-03-file-folder-solid/reference-folder.png`); P2 *"line cut doesnt need to be there"*. P3, on Figma's `folder` having no solid: *"i dont see folder solid, it would be a variant.. are you saying there are icons in code that arent in figma?"*; P4 *"so i cant trust figma ur saying?"*; P5 *"how are you gonna rectify this ? add to /p"*. P6 *"thats it? nothings else?"*, answered with the two things below; P7 *"ok wrap that to /p as well"*. Earlier the same day, on the collections: P8 *"its alot of variable collections"*, P9 *"read all of them scrudinise purpose. give me honest justification"*; on the tickets: P10 *"code only, we sync with figma later"*. On `kbd`: P11 *"what about kbd why does that get a collection?"*; P12 *"size change is a mode not a property in the code?"*; P13 *"so you are claiming that I made a rule about kbs?"*; P14 *"so delete collection/"*, then `/p wrap to plan`. On `table`: P15 *"what about this table point? spacing legacy??"*; P16 *"so when i said read and scrutinise you just skipped it?"*. On `icon`: P17 *"and this icon collection really has to exist like this? thats how its correctly set up?"* (answered: yes, it stays). P18 *"ok wrap outstanding to /p as we wait for the read agent"*. P19 *"I would think raw tokens like numbers and primitives the most base tokens, which are used in color, spacing and opacity [which is used in fg oq and ab scales] should be three collections?"*; P20 *"I mean isnt this already set up a certain way in the css? why are we not using that setup?"*. P21 *"ok you talk about following code left and right, but it soudns like you havent even looked at this paralell before? are you suggesting something?"*; P22 *"wrap to plan and print a simple tree of how the collections would be named paired to its source"*. P23 *"so are we just skipping the collection title? why wouldnt we match it to the source?"*; P24 *"literally why skip the kol prefix? like your already half way there, might as well just ... do it"*. P25 *"so whats the solution?"* then *"ok and where will ab go?"*; P26 *"right and we just use the opacity scale ? is that the 16 step scale?"*; P27 *"weird, why is disabled 50 a step? is that code?"*, *"are you saying its correct or incorrect"*, then add to `/p`.
**Status:** DRAFT 2026-12-03, rewritten on P2, W3 added on P5, W4 and W5 added on P7, 5.4 and 5.5 added on P11 to P14, 5.2 changed and 5.6, 4.5 and 4.6 added on P15 to P18, W6 added on P19 and P20. He removed `row`, `tree`, `tabs`, `menu`, `rail-docked` and `label` himself 2026-12-03 (13 collections left). Nothing built. No go on any phase.
**Shape:** W › phase › list.
**Laws carried:** a solid is a variant of the one name: the plain name is the line drawing, `variant="solid"` draws the solid, `-solid` is only storage. A solid is redrawn on the 24 grid, never the line drawing with a fill. Icons are drawn in the iconset file on their base and shown at 24; reviews happen there, no review artifact. The same drawing is one output. Never name an outside icon source. Icons take `oq`. Nothing deleted: a replaced file goes to `_tmp/`. Figma work is one kol-figma-agent run at a time; code to kol-build-agent.
**How a phase closes:** measurable acceptance line first, the icon gates green (`validate:icon-tags`, `validate:icon-fills`, `validate:icon-duplicates`), then one look by me at 24 and 12, light and dark.
**Time (estimates):** W3 first: 3.1 one read of about 15 minutes; 3.2 one kol-figma-agent run whose length the count sets (about 2 minutes an icon); 3.3 one kol-build-agent run, about 30 minutes. W1 one kol-figma-agent run, about 15 minutes. W2 one kol-build-agent run, about 15 minutes, then a publish of kol-icons.
**Time, W4 and W5 (estimates):** W4 about 30 changed or new parts at 10 to 15 minutes each, so 5 to 7 hours of kol-figma-agent runs, one at a time, in four runs by tier; the list of 4.1 sets the real number. W5 one run of about 1 hour, nearly all of it the `weight` fold (2,150 layers).
**Order:** W3 first (it fills the folder solid, so 1.1 closes inside it), then W1, then W2. W5 before W4 (fewer collections to bind against). W4 last and longest. One Figma run at a time throughout.

---

## What was read, 2026-12-03

- `packages/icons/src/kol-icon-set-interface/objects/folder.svg`: the line folder, one path, 1.5 stroke.
- `objects/folder-solid.svg` exists (one of 15 `-solid` files in the set). It is the folder's shape filled, no cut line: with P2 that is the drawing he asked for, so the folder is already shipped.
- `pages/file.svg`: the line file, two paths. There is no `file-solid`.
- The cut of each icon is read from its markup at build (`scripts/extract-icon-cuts.mjs` to `cuts.json`); `IconLoader` draws `variant="solid"` from the `-solid` file.
- Users of `folder` or `folder-solid` in the packages: `MediaLibrary`, `MediaLibraryPages`, `ColumnBrowser`, `SectionText`.

---

## W1 — The file solid is drawn in the iconset file (P1, P2)

### 1.1 — Folder solid — already shipped
- `folder-solid` is the plain solid folder, no cut line (P2). Nothing to draw. The iconset file's `folder` cell is checked to hold it as the `solid` variant; if it does not, it is added there from the shipped file.
- **Acceptance:** the `folder` set in the iconset file has a `solid` variant equal to the shipped `folder-solid.svg` (path compare: 0 differences).

### 1.2 — File solid
- Cause: `file` has no solid cut, and its line drawing is two open paths, so a fill alone does not make one.
- Drawn on the file base: the page's outline as one closed shape, filled, the cut corner kept as the outline's own chamfer. No inner cut, no fold line (P2).
- **Acceptance:** the `file` set has a `solid` variant, one closed filled path whose outer bounds equal the line file's (16 by 20 at 4, 2); the cell shows line and solid side by side at 24.

## W2 — The file solid ships in kol-icons (P1)

### 2.1 — Export and publish
- `file-solid.svg` is new in `pages/`. Ink `currentColor`, `cuts.json` regenerated, its tags and its inventory row. `folder-solid.svg` is not touched.
- **Acceptance:** `KOL_ICON_SET_INTERFACE_META['file-solid'].cut` is `solid`; `<Icon name="file" variant="solid">` and `<Icon name="folder" variant="solid">` both render a filled shape at 24 and 12; the three icon gates pass; kol-icons published and live on the registry.

## W3 — The iconset file equals the code, and stays equal (P3, P4, P5)

Cause: nothing compares the two. An icon or a cut that lands in code (a ticket, a code-only round) is missing from the iconset file until someone notices, as `folder-solid` was. The file cannot be trusted until it is counted, and it drifts again unless the count is part of the work.

### 3.1 — The count
- Every icon name and cut in `packages/icons/src` (interface and signal sets, `cuts.json`) against every component and `solid` variant in the iconset file, both directions. Read only.
- **Acceptance:** one list in `_tmp/2026-12-03-file-folder-solid/parity.txt`: in code and not in Figma; in Figma and not in code; same name, different drawing (path compare). Each line a name and a cut.

### 3.2 — Every gap is filled, code wins
- An icon or cut in code and not in Figma is added to its cell from the shipped file: a solid becomes the `solid` variant of its set, never a second component. A different drawing takes the code's. A component in Figma with no code file is not removed: it is listed for his ruling.
- **Acceptance:** the count of 3.1 run again reads 0 in "in code and not in Figma" and 0 in "different drawing"; one look at each added cell at 24.

### 3.3 — The count runs with every icon change
- The count becomes a mode of the tool that already moves icons between the two, `scripts/import-figma-icons.mjs` (`--parity`, reading the same Figma export it reads today), so it is one command and not a new check to maintain.
- The rule goes in its one source, `docs/operations/10-figma/03-icon-work.md` and the export steps in `04-icon-export.md`: an icon round, in Figma or in code, ends with the parity run at 0; an icon added in code only is added to the iconset file in the same round.
- **Acceptance:** `node scripts/import-figma-icons.mjs --parity <export>` prints the three lists and exits non-zero when any is not empty; run on today's file after 3.2 it exits 0; the two docs name the command.

## W4 — The library takes today's code changes (P7, P10)

Cause: the fxr tickets of 2026-12-03 were built code only on his word, so the library is behind the code by every one of them. Same drift as the folder solid, for components.

### 4.1 — The list
- Every line of the kol-component, kol-theme and kol-shell changelogs from 0.396.0, 0.241.0 and 0.138.0 to the versions live when this runs, one row each: the part, what changed (new part, new variant, new size, new prop, moved package, look value), and its library master. Rows that change nothing a master can show (a keyboard handler, an accessible name) are marked so and skipped.
- **Acceptance:** the list is in `_tmp/2026-12-03-file-folder-solid/library-behind-code.md`, one row per changelog line, every row marked build or skip with the reason.

### 4.2 — New parts get masters
- `ButtonGrip`, `SliderStops`, `MenuHead`, and `Breadcrumb` and `ToolRailSlot` if the library has none: each a component set on its tier's page, measured from the live preview, in the page setup of `06-page-setup.md`.
- **Acceptance:** a component set of each name exists (script), its sizes within 1 px of the preview's computed boxes, the page's audit at 0.

### 4.3 — Changed parts get their variants, sizes and props
- The existing masters take what the code now has, named as the code names it: Avatar `24`, `ring`, the remove state; Button `field`, `muted`, kolbox `lg` 32; ButtonSplit `tool` and `action`, `filled`; MenuTrigger `leading`, `chevron`; Menu `head`; AccountMenu `showName` and the kolbox chip; Input `bare`; IconToggle `2xs`, `accent`; OptionRow `description`; CloseButton `media`; TabsRow `vertical`, `note`; TabsDocument `pinned`; MediaTile `pick`; SwatchStack's picked chip; Tag's dismiss; and the rows of the second ticket round. Two options are a toggle, a size is a mode where the page already does it that way.
- **Acceptance:** for every build row of 4.1, the named property or variant value exists on its master (script: 0 rows missing), measured against the preview within 1 px; each touched page's audit at 0.

### 4.4 — The theme values
- kolbox values that changed in kol-theme (Button `lg` height and padding, the Input glyph gap, the option row, the breadcrumb, the account chip) are written into the library's variables for the kolbox modes.
- **Acceptance:** each changed token's library variable equals the value Chrome computes from kol-theme (script diff 0).

### 4.5 — Values the library holds that the code does not
- Found 2026-12-03 while moving layers off the inverse ladders: the library's `surface/on-inverse` is 252,251,248 in Light and 14,14,17 in Dark, where kol-theme 0.244.0 computes #ffffff and #000000. The `theme` variables are compared with what Chrome computes from kol-theme, every variable, every mode, and corrected to the code.
- SiteHero's overlay is `surface/on-inverse` at 80 %, the code's dark; the code's light is 32 %. One paint opacity cannot hold both, so the overlay's opacity becomes a `theme` variable with the two values.
- **Acceptance:** script diff of every `theme` variable against the computed CSS, 0 mismatched in any mode; the overlay reads 32 % on a Light frame and 80 % on a Dark one.

### 4.6 — The themes the library does not have — TALK
- `theme` has four modes (Light, Dark, kolbox dark, kolbox light). The code has minimal and folio (`reader`) as well, each in light and dark, so those themes' colors and ladders are not in Figma.
- For his ruling: whether they come in as four more modes of `theme`, and when.

## W5 — Nine variable collections instead of nineteen (P7, P8, P9, P11 to P14)

Cause: nine collections were made by earlier runs and nothing sets their modes, or nothing live is bound to them. Read in full 2026-12-03 (the table is in the session's report: 19 collections, bound layers and code mirror for each).

### 5.1 — Six go — collections removed by him 2026-12-03; the rebinds below are still to do
- `tree` (bound to nothing), `tabs`, `rail-docked`, `label` (bound only in `_trash`): the trashed layers are unbound from them, then the collections are his to remove.
- `row`: the ten live layers are the swatch of `SwatchGrid` on Molecules (master and 9 instances), width and height on `row/icon`, always 16. They bind to `spacing/4`, which holds that 16.
- `menu`: its one style, the text style `kolbox/menu`, is used by 17 layers, none on a live page (12 in `_trash`, 5 on two component sets that belong to no page, `_TreeRow kolbox` and `_HomeRailGroup`). The two orphan sets move to `_trash`, the style is renamed `_kolbox/menu` so it does not publish, and its two bindings are cleared.
- **Acceptance:** 0 nodes and 0 styles bound to a variable of `tree`, `tabs`, `rail-docked`, `label`, `row` or `menu` on every page, `_trash` included (script count); `SwatchGrid`'s swatch still measures 16 by 16.

### 5.2 — Three fold
- `weight` into `type`: the 2,150 layers on `weight/ui` and its four text styles take `type`'s font-weight variables. Read first how the `Medium` mode set on about 220 nodes maps to a `type` variable, since `type`'s modes are fonts, not weights; if no `type` variable gives the same result, this fold stops and is written up as TALK.
- `opacity`: `opacity/disabled`, the only one of 19 that is bound (57 layers), moves to `theme` as one number; the layers rebind.
- `table` (changed on P15): in code `compact` is a prop on `Table` (`Table.jsx` 38, 66), so it is a `compact` toggle on the `Table` master, true and false, each one's two cell paddings bound to the `spacing` variables the modes alias today; the 24 layers on Organisms move off the collection. Which `spacing` variable the default takes waits for 5.6: today it points at `spacing-legacy/3` and `spacing-legacy/4`.
- **Acceptance:** 0 nodes and 0 styles bound to `weight`, `opacity` or `table` (script count); a before and after screenshot of one master per fold shows no change.

### 5.4 — `Kbd` takes its size as the code has it, and `kbd` goes
- Cause: `kbd` is a collection whose two modes (md, sm) set `Kbd`'s height, side padding, glyph and type size. In code that is a property, `<Kbd size="sm">` (`Kbd.jsx`, `.kol-kbd-sm` and `.kol-kbd-md`). The collection was built on the sentence corrected in 5.5, not on a ruling of his.
- The `Kbd` master gets a `size` variant with `sm` and `md`, each variant's four values bound to the `spacing` variables the modes alias today (md: `spacing/5`, `spacing/1-5`, `spacing/3`, type 12; sm: `spacing/4`, `spacing/1`, `spacing/2-5`, type 10). Every instance that sets the `kbd` mode to sm (SearchInput and the `Kbd` instances) takes `size=sm` instead.
- **Acceptance:** 0 nodes bound to a `kbd` variable and 0 nodes with an explicit `kbd` mode (script count); `Kbd` has a `size` property with exactly `sm` and `md`; each of the 60 layers measures what it measured before (script, 0 differences).

### 5.5 — The sentence that made it is corrected in its one source
- Cause: the Figma law file's rule 7 carries "Size or spacing changes are variable modes, not properties". His quoted words there are only that two options are a toggle; the size sentence was written by an agent, and runs built collections on it.
- The sentence is replaced by what holds: a size the code takes as a prop is a `size` variant on the component, named as the code names it; a variable mode is for a value several parts switch together (a theme, a breakpoint, a tone, the icon size). The wording is shown to him before it is written: it is his law file.
- **Acceptance:** the law file no longer contains "variable modes, not properties" (grep 0); the new sentence is the one he approved.

### 5.6 — Inside the collections that stay — TALK: read back 2026-12-03, his rulings
- Cause: the scrutiny judged each collection as a whole and skipped what is inside (P16). The read is in `_tmp/2026-12-03-file-folder-solid/collections-inside.md`. About 127 variables are bound to nothing.
- `spacing-legacy` is named upside down: it is the group with the code's names (`--kol-spacing-N`) and the one more than 5,000 layers bind. The group called `spacing` has no code names, 17 of its 35 bound to nothing. Proposed: the code's scale is `spacing`, one group, 17 steps as the code has them; the other group's extras go.
- `opacity`: 18 of 19 bound to nothing, and the code has no such tokens. It only earns its place if W6 makes the stops the base of the ladders.
- `size`: 15 of 75 live, 17 only in `_trash`, 42 bound to nothing; `rail-w/app` is 380 where the code is 320; five control heights carry two names each.
- Groups that mirror nothing in code and are bound to nothing: `spacing/stroke` (7), `radius/ui` (2), `size/bp` (5), `breakpoint/grid` (2). Unused inside live groups: `theme/accent`'s secondary set (5), `theme/is-light`, `tone` (9 of 17), `type/text-body` (3), `type/font-style` (9), `breakpoint` text and leading (7).
- Modes nothing sets: `radius` Touch, `size` Touch, `tone` accent, `weight` Semibold and Bold, `table` compact.
- `theme/editor/accent-primary` (69,132,136) is in no CSS.
- For his ruling, then phases: the unbound go (variables bound to nothing, those only in `_trash` after their layers are unbound); the spacing names are put right; the modes nothing sets go. Nothing is removed before he rules.
- **Acceptance (once ruled):** 0 variables bound to nothing in the collections that remain (script count), except those he names to keep; every `spacing` variable carries the code's name as its web syntax.

### 5.3 — He removes the nine
- Six are removed (2026-12-03). His GUI step after 5.2 and 5.4: `weight`, `opacity`, `table`, `kbd`. The library goes from 13 collections to 9: `theme`, `primitives`, `type`, `spacing`, `radius`, `size`, `breakpoint`, `tone`, `icon`.

## W6 — The collections carry the CSS files' names (P19 to P24)

Cause: the library's collections were made run by run, never mapped from the code. kol-theme already has the layering, one file per layer, and Figma does not follow it.

**What the CSS has (read 2026-12-03, `packages/theme/kol-theme.css` import order):**

| Layer | CSS file | Holds | Library today |
|---|---|---|---|
| raw colors | `kol-base-tokens.css` (and `packages/framework/kol-brand-color.css`) | the neutral ramp, absolutes, the brand colors | `primitives` |
| raw numbers | `kol-design-tokens.css` | the spacing scale, radius, content and rail widths, control heights, shadows, the z ladder, four opacity values | split over `spacing`, `radius`, `size`, `opacity` |
| colors by theme and mode | `kol-color.css` | surfaces, accent, borders, states, per theme | `theme` |
| ink ladders | `kol-opacity.css` (`fg`), `kol-opaque.css` (`oq`) | each step a `color-mix` of the ink at a fixed percent, into transparent or into the surface | baked into `theme` as finished colors |
| type | the `kol-typography` and `kol-type-*` files | the ramp and the classes | `type`, plus `weight` |
| by screen | the media queries | display sizes, section padding | `breakpoint` |

**Where his three base collections meet the code:** raw colors and raw numbers are real layers in the CSS. The ladders' percents (01 to 96) are not tokens in the CSS: they are written inside each `color-mix`. In Figma they can be, which is his third base collection: the 16 stops as numbers.

### 6.1 — The map, token by token
- Every token in the five token files against every variable in the library: which collection it is in, which it should be in by the table above, and what has no counterpart either way. Read only. Uses 5.6's read.
- Read in the same pass: whether Figma lets a paint's opacity be bound to a number variable in a color style. If it does, an `fg` step can be built as the code builds it (the ink, at the stop's percent) instead of a baked color; `oq` mixes into the surface and stays baked.
- **Acceptance:** one table in `_tmp/2026-12-03-file-folder-solid/css-to-collections.md`, a row per token group, and a yes or no on the paint opacity binding with the test that showed it.

### 6.2 — The shape
- Ruled on P23 and P24: a collection carries its source file's name, `kol-` prefix included. Eight collections (P25: the three theme files share one collection so a frame sets its theme once, as the code does; the file names are the groups inside it):

```
kol-base-tokens     ← packages/theme/kol-base-tokens.css        (neutral ramp, absolutes, control heights)
kol-brand-color     ← packages/framework/kol-brand-color.css    (hues, grey)
kol-design-tokens   ← packages/theme/kol-design-tokens.css      (spacing, pad, gap, radius, content, rail, float, the four opacity values)
kol-color           one collection, the theme modes set once
├─ kol-color        ← packages/theme/kol-color.css              (surface, accent, border, ui, palette, focus)
├─ kol-opacity      ← packages/theme/kol-opacity.css            (fg, fg-ab)
└─ kol-opaque       ← packages/theme/kol-opaque.css             (oq, oq-ab)
kol-typography      ← packages/theme/kol-typography.css, kol-typography-mono.css   (fonts, the ramp, sizes by screen; `weight` and `breakpoint` fold in)
kol-components-molecules ← packages/theme/kol-components-molecules.css   (the --kol-tone-* tokens)
kol-components-atoms ← packages/theme/kol-components-atoms.css   (the Icon `size` prop and stroke)
```

- A variable sits in the collection of the file that defines its token; inside, the group is the token's own prefix (`spacing`, `radius`, `surface`, `fg`).
- From today's 13: `primitives` splits into `kol-base-tokens` and `kol-brand-color`; `spacing`, `radius` and `size` go into `kol-design-tokens` (control heights into `kol-base-tokens`, where the code has them); `theme` becomes `kol-color` with the three file names as its groups; `type`, `weight` and `breakpoint` become `kol-typography`; today's `opacity` stops go (the code has no such tokens); `table` and `kbd` move onto their components (5.2, 5.4).
- `ab` (P25): `fg-ab` and `oq-ab` sit in `kol-color` beside `fg` and `oq`, variables and color styles both. The two poles (`--kol-color-ab-white`, `--kol-color-ab-black`) are in `kol-base-tokens`, where the code defines them.
- The ladder is the 16 steps 01, 02, 04, 06, 08, 12, 16, 24, 32, 40, 48, 64, 72, 80, 88, 96; `oq-ab` alone has a 17th, `100` (P26).
- `disabled` is in the wrong place (P27): today's `opacity` collection lists it among the steps. It is not a step: it is `--kol-opacity-disabled: 0.5`, one of four named values in `kol-design-tokens.css` (289 to 292) with `hover` 0.8, `subtle` 0.6 and `loading` 0.7. It moves to `kol-design-tokens` as `opacity/disabled`, the other three come in beside it, and its bound layers move with it. The collection's `0` and `100` are not in the code and go with the stops.
- `tone` is `kol-components-molecules` (the `--kol-tone-*` tokens live there) and `icon` is `kol-components-atoms` (plan-2026-12-03-collection-names-finished W1.1).
- **Acceptance:** every collection title is a file name in `packages/theme` or `packages/framework` (script check); every variable's web syntax names a token defined in that file (script, 0 misses, except the Figma-only font mechanics listed in 5.6's read); a frame set to each theme once measures the code's computed colors; `kol-design-tokens` holds `opacity/hover`, `disabled`, `subtle` and `loading` at 80, 50, 60 and 70, and no ladder group holds `disabled`.
- Nothing here is built before he rules. It replaces 5.2's `opacity` fold if he takes it.

## Built 2026-12-03 (under the goal)
- W3, W1, W2: done. Iconset file has everything the code has; folder and file carry a `solid` variant; `file-solid` live in kol-icons 0.76.0; the count is `node scripts/import-figma-icons.mjs --parity <export>`. In Figma and not in code, for his ruling: `_tmp/2026-12-03-file-folder-solid/parity.txt`.
- W6 with W5: done. Collections renamed in place: `kol-base-tokens`, `kol-brand-color`, `kol-design-tokens`, `kol-color`, `kol-typography`, `kol-typography-weight`, `kol-typography-breakpoint`, `tone`, `icon`. Weight and breakpoint stay their own collections: their modes are set on about 1,400 and 130 frames. `Kbd` has `size`, `Table` has `compact`. Paint opacity cannot be bound to a variable in Figma, so the ladders stay baked. Safe for him to remove: `opacity`, `radius`, `size`, `kbd`, `table`.
- W4: 4.1 done (the list). 4.5 done for values: 483 compared, 9 corrected; `surface/on-inverse` was NOT wrong (the default theme computes what the library holds; the earlier note mixed in the minimal theme). Left: kolbox light `accent/secondary` (156,74,30 against the code's 173,80,56), SiteHero's overlay layer to bind to `kol-color/site-hero/overlay`.
- W4.2 to 4.4: NOT built. Figma's call limit for the account was reached 2026-12-03; three agents stopped before writing a master. Resume with `_tmp/2026-12-03-file-folder-solid/w4-brief.md` and the three sets (atoms and theme values; molecules A to M; molecules O to Z and organisms), one agent at a time.
- Still his: 5.5 (the law sentence), 4.6 (minimal and folio modes).

## His steps
- A go on the plan. After 3.1: his ruling on any Figma component that has no code file. After W1: his look at the file cell in the iconset file, if he wants it before W2. After W5: remove the last four collections (5.3). Before 5.5: his yes on the sentence. After W4 and W5: one publish of the library.
