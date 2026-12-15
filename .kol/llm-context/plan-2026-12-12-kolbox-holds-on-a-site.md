# Plan — Kolbox holds on a site: type, controls and colours are the Style's values

**Raised:** 2026-12-11 and 12-12, six tickets from kol-website (the foundry at `/c` Default against `/d` Kolbox, then metrics and eleven kolkrabbi.io pages), in `lobby/inbox/`. Points verbatim, his words as the tickets carry them:
- P1 (TypeRolesWhichFollowTheStyle): "TG rot took the role of right grotesk which in kol was headers not body or label."
- P2 (same): "why is this mono here? because kolbox doesnt use mono, what is causing the confusion?"
- P3 (PillAndTagNotKolbox): "you put in a component that's fully rounded and mono. that's not kolbox compliant."
- P4 (SizeNamesAcrossComponents): "that size, where does it come from? its different then see all"
- P5 (SecondaryToneIsNotSecondarySurface): "shouldn't secondary tone use secondary-bg?"
- P6 (same): "primary is primary bg while inverted is blue?"
- P7 (KolboxColoursNotHolding, the beige caption bar): "whats going on here?"
- P8 (KolboxComponentsNotAligned): no words of his; the ticket's three measured gaps (mono titles, field fill swapped, radius 5 against 4).
- From the showcase walk (plan-2026-12-09-showcase-one-style-switch), the points with the same causes: its P1 (Theme and Kolbox named twice), P9, P21, P25 and P35 (mono under Kolbox).
- From plan-2026-12-09-type-classes-follow-the-skin, its P1: "all these use mono, but we are in workbox. so ??"

**Status:** SET ASIDE 2026-12-12 on his word ("you are making connections where there are none"). Nothing built, takes over nothing, and its inverse-surface phase (3.1) is wrong: the beige is Kolbox's own. The plan in force is plan-2026-12-12-two-simple-tickets.md.
**Shape:** W › phase › list.
**Laws carried:** a theme is values only, no component asks which Style it is in (ARCHITECTURE 8); one build per control (plan-2026-12-08-one-build-per-control: a Style sets colour, font, radius and density, nothing else); a ground, a fill and a line name a role (plan-2026-12-08-default-on-roles); the DS owns the UI (10); gates and wide checks run last, on his yes (11); nothing deleted, out goes to `_local/retired/`; another repo's code changes only by ticket; a catalog doc moves with its file; Tailwind first; never touch copy; no middot.
**How a phase closes:** measurable acceptance line first, gates green on his yes, then Playwright against his own words.

## What this plan takes over

- **plan-2026-12-09-type-classes-follow-the-skin**, whole: it is W1 here. It was planned and never built.
- **plan-2026-12-09-showcase-one-style-switch W2 and W6**: W5 and W1 here. Its W6.3 (move 171 files to role classes by hand) is replaced by W1's value fix. Its W0, W1, W3, W4, W5, W7, W8 and W9 stay there, parked, untouched.
- AGENT-CONTEXT's parked "Tone variable names in plain words" (2026-11-03) and "A trigger and its menu, one fill" (2026-12-06): W4 and 2.3 here.

## What was read (2026-12-12, kol-theme 0.275.0, the version kol-website runs)

- **Type.** A Style already sets a face for controls, rows and the UI roles (`--kol-ctl-font`, `--kol-ui-row-font`, `--kol-ui-title-font`, `-section-`, `-label-`, `-help-`, `-body-`, `-document-font`; `kol-base-tokens.css` 290 Default mono, 324 Kolbox sans). The two older families do not: `kol-mono-*` and `kol-helper-*` write `--kol-font-family-mono` themselves (`kol-type-mono-classes.css`), 610 and 476 uses on 2026-12-09. Every part on them stays mono under Kolbox: Accordion, `kol-table`, `kol-menu-btn`, the three eyebrows, `kol-shell-header-tab`, Pill, the dashboards' `dash-*` classes. Button, Dropdown and Tag switch because they read `--kol-ctl-font`. One cause, the family's face is a fixed font and not a value.
- **Nothing marks mono by meaning.** Code, a path, a hex value, a number column and a key cap wear the same class as a label that only wanted the house text.
- **Sizes.** Density is the Style's: `--kol-size-xs/sm/md/lg` is 22, 24, 32, 40 on Default and 24, 24, 24, 32 on Kolbox. Button reads it at every step. Input reads it at xs and sm only: `.kol-input.kol-control-md` and `-lg` read `--kol-ctl-md` and `--kol-ctl-lg`, the fixed 32 and 40 (`kol-components-atoms.css` 2167, 2168). That is the 40 field beside the 32 button.
- **Radius.** Default is `--kol-radius-4` on Button and Input. Kolbox sets `--kol-btn-r` and `--kol-input-r` to `--kol-radius-5` each on its own (atoms 2223, "as the button"), and the Dropdown trigger and Input sm are not covered. No one value a Style sets.
- **Field.** Input fills with `--kol-input-bg`, which Kolbox sets to `--kol-ui-field`; the Dropdown trigger has its own variable. The ticket measures them swapped between the Styles.
- **Pill.** `Pill.jsx` takes `kol-helper-*` and `.pill-*` (fully round, 0.04em tracking); kol-theme has no Kolbox value for it. Tag follows the Style already.
- **Inverse surface.** Kolbox dark: `--kol-surface-inverse` is `#ebdbb2` (`kol-color.css` 317, 384), a Gruvbox beige, where Kolbox dark's ink is white. Kolbox light: `#3c3836`, which is its ink, with `#f9f5d7` cream on it where its ground is `#f7f6f0`.
- **Nested mode.** Not the cause the ticket names. Since the 2026-12-03 release Kolbox's colour blocks match a nested `data-theme` (`kol-color.css` 229, 230, 307, 308). The foundry footer is `bg-surface-tertiary`, and Kolbox deliberately does not set tertiary or sunken (the block's own comment: they "keep the DS's dark and light values"). So a tertiary block draws Default's near-black `rgb(14,14,17)` on Kolbox's `rgb(29,32,33)` page.
- **Tones.** `tone="primary"` is the accent, `tone="secondary"` is the field wash, and Kolbox sets `--kol-btn-inverted-bg: var(--kol-btn-primary-bg)` (atoms 2091), so inverted and primary draw the same blue. The names collide with `surface-primary` and `surface-secondary`.
- **The showcase cannot show Default.** `showcase/index.html` pins Kolbox on `<html>` and the card's Theme column only adds Kolbox, so no page here can check a part in both Styles by eye.

## W1 — Type: every face is the Style's value (P1, P2, P3, P8; showcase P9, P21, P25, P35)

### 1.1 — The two families read the Style
- New tokens beside the others: `--kol-type-text-font` (the `kol-mono-*` family) and `--kol-type-label-font`, `--kol-type-label-ls` (the `kol-helper-*` family). Default: mono, mono, 0.10em. Kolbox: the sans, the sans, `--kol-ui-text-ls`.
- The fifteen classes read them. Sizes, line heights and weights stay each class's own.
- Acceptance: `grep -c "font-family: var(--kol-font-family-mono)" packages/theme/kol-type-mono-classes.css` prints 0; a `kol-mono-12` and a `kol-helper-10` element compute Inter on Kolbox and JetBrains Mono on Default.

### 1.2 — Parts that set mono themselves read a role
- A script lists every rule in `kol-components-*.css` and `kol-framework.css` that writes `--kol-font-family-mono` outside code and specimen parts (the seven `dash-*` classes, `kol-table`, `kol-menu-btn`, `kol-eyebrow`, `kol-section-text-eyebrow`, `kol-doc-eyebrow`, `kol-shell-header-tab`, `kol-accordion-*` and what else it finds). Each reads the role's face instead.
- The per-component Kolbox `font-family-sans` patches (about 50) go to `_local/retired/` once the role carries the face.
- Acceptance: the script prints 0; 0 Kolbox `font-family-sans` patches left in `kol-components-*.css`; on the ticket's seven components under Kolbox, 0 text nodes compute JetBrains Mono; on Default each computes what it did before, against a capture taken first.

### 1.3 — Sizes on Kolbox, and the 14 label — TALK
- Kolbox's UI text is 11 on 16; `kol-mono-12` is 12, `kol-helper-14` is 14. Recommendation: the classes keep their sizes, only the face and tracking move.
- The ticket's ask: `kol-ui-label` and `kol-ui-row` stop at 11, so a site's 14 single-line label (a card's name bar, a picker) has no role. Recommendation: after 1.1 a site uses `kol-helper-14`, which now follows the Style, and no new role is added.

### 1.4 — Uppercase labels on Kolbox — TALK
- The helpers read as uppercase eyebrows; Kolbox's own labels are sentence case at 500. Recommendation: on Kolbox a helper keeps its case as written and loses the wide tracking.

### 1.5 — One class says "this is mono" — TALK
- 1.1 turns code, paths, hex values and number columns into Inter unless they are marked. New class `.kol-mono` (the face alone), written after the families so it wins.
- An audit table of the uses that mean mono (code and tokens, paths and file names, hex and number inputs, number columns and counts, timecodes, key caps, the install line) is written into this plan before any edit; he reads it first.
- Open in it, his call: the metrics tiles' figures (`kol-mono-20`), which the ticket reports as a fault and a number column would keep.
- Acceptance: every "keep" row carries `.kol-mono` (the count matches the table); a `kol-mono-12 kol-mono` element computes JetBrains Mono on Kolbox.

### 1.6 — The typography doc says which set follows the Style
- `docs/documentation/01-foundations/03-typography.md` and the lookup say, per set: the ramp (`kol-sans-d/h/u/t/l`) is the headline face in every Style; `kol-mono-*` and `kol-helper-*` are the house text and label in the Style's face; `kol-ui-*` is app chrome; `.kol-mono` is mono by meaning.
- One sentence for a consumer, as the ticket asks, on which set to use for UI text that must work in both Styles.
- Acceptance: the doc's table has one row per set with a "follows the Style" column, yes or no in each; `pnpm validate:docs` clean, on his yes.

## W2 — Controls: one field, one radius, one ladder per Style (P3, P4, P8)

### 2.1 — Input reads the Style's ladder at every step
- `.kol-input.kol-control-md` and `-lg` read `--kol-size-md` and `--kol-size-lg`, as xs and sm do and as Button does. A script lists every other control that reads `--kol-ctl-xs/sm/md/lg` directly for a height; each moves the same way.
- Default does not move (its `--kol-size-*` are the same 32 and 40). On Kolbox an Input md goes 32 to 24 and lg 40 to 32; kol-fxr's uses are counted first and written here.
- Acceptance: the script prints 0; `pnpm measure:skins` gives Button, Input and Dropdown the same height at each of xs, sm, md and lg, in each Style; Default's heights equal the capture taken first.

### 2.2 — One control radius a Style sets
- One token, `--kol-ctl-r`: Default `--kol-radius-4`, Kolbox `--kol-radius-5`. Button, Input at every size, the Dropdown trigger and every control the 2.1 script lists read it; `--kol-btn-r` and `--kol-input-r` stay as each part's own override and Kolbox stops setting them.
- Acceptance: Button, Input (sm, md, lg) and the Dropdown trigger compute one radius under Kolbox and one under Default; Kolbox's block sets 0 per-component radius variables for those three.

### 2.3 — One field treatment per Style
- The Dropdown trigger and Input rest on the same fill and line in each Style, both from `--kol-ui-field` and `--kol-ui-line`. This is also the parked "a trigger and its menu, one fill" for the trigger half.
- Acceptance: side by side in each Style, Input's and the Dropdown trigger's computed background, border colour and radius are equal at rest, hover and focus.

### 2.4 — Pill's shape is the Style's
- `.pill-*` reads `--kol-pill-r`: Default fully round as today, Kolbox `--kol-ctl-r`. Its type follows from 1.1; the 0.04em tracking moves to the label token.
- The ticket's ask 3: Badge and Tag `tertiary` measured the same way and written here.
- Acceptance: under Kolbox a Pill computes Inter and the control radius; under Default it measures as the capture taken first.

### 2.5 — Which step a site uses — TALK
- Kolbox's ladder is 24, 24, 24, 32, so a Button with no size is 24 on a site, the tool UI's dense size (the foundry's Cart). Recommendation: no change to the ladder; the sizes doc says a site in Kolbox asks for `lg`, and Default's `md`.
- `docs/documentation/01-foundations/09-sizes.md` gets one table: each step's height, type and glyph in each Style. Its line "one height per size, 22, 24, 32, 40" is true of Default only today.
- Acceptance: his word on the recommendation; the table has four rows and both Styles, and its numbers equal `pnpm measure:skins`.

## W3 — Kolbox's colours (P7)

### 3.1 — The inverse surface is Kolbox's ink
- Kolbox dark: `--kol-surface-inverse` its ink (`#ffffff`), `--kol-surface-on-inverse` its page ground. Kolbox light: the inverse stays `#3c3836`, `on-inverse` becomes its ground `#f7f6f0`. The system mirror (384) the same.
- Acceptance: `grep -c "ebdbb2\|f9f5d7" packages/theme/kol-color.css` prints 0 inside the Kolbox blocks; a `bg-surface-inverse text-inverse` element computes the ink and the ground of its mode in both Kolbox modes.

### 3.2 — What a tertiary or sunken block draws on Kolbox — TALK
- Kolbox keeps the DS's tertiary and sunken on purpose (the float well and the editor's canvas read them). On a site that is a near-black footer on a `rgb(29,32,33)` page. Recommendation: Kolbox sets its own tertiary (a step under its page ground, in its own hue) and leaves sunken alone.
- Before the ruling: a fixture page with a nested `data-theme="dark"` and `="light"` block under Kolbox, measuring every surface and ink token against the page-level values, so the nested claim is proved or a real gap is listed here.
- Acceptance: the fixture prints 0 tokens that differ between a nested mode block and the same mode on `<html>`; his word on tertiary.

### 3.3 — `inverted` on Kolbox — TALK
- Kolbox draws `inverted` as `primary`, by an earlier decision ("inverted draws what primary draws: the action"). The foundry's See All and Subscribe turn blue. Recommendation: Kolbox's inverted is its ink on its ground, as Default's, so the two tones differ in every Style; kol-fxr's `tone="inverted"` uses are counted first, since each turns from blue to ink.
- Acceptance: his word; then `primary` and `inverted` compute different fills in both Styles.

## W4 — Tone names (P5, P6)

### 4.1 — What the tones are called — TALK
- `primary` and `secondary` read as surfaces and are not. Recommendation: name a tone by what it draws: `accent` (today's primary), `ink` (inverted), `field` (secondary), with `outline`, `ghost` and `sunken` as they are; the old names stay as aliases on the retirement ledger. The parked rename of `--kol-tone-bg/-fg/-border` to ground, ink and edge rides with it or stays parked, his call.
- Acceptance: his names; each renamed with its alias, its doc and its catalog row in one change, and code and the Figma `tone` collection renamed together.

### 4.2 — The Button doc says what each tone fills with
- One table on the Button page: per tone, the token it fills with, solid or see-through, in each Style. Buildable before 4.1; the names in it change when 4.1 is ruled.
- Acceptance: six rows, both Styles; each cell equals the computed fill on the showcase's Button page.

## W5 — The showcase shows both Styles (showcase P1, P21, P25)

### 5.1 — The site's Style comes from the shell
- The showcase takes the shell's `useStyle('kolbox')` and the Style row in Settings › Display, as folio and fxr do; the pinned attribute leaves `index.html`. The preview card's Theme column goes; Background stays.
- Acceptance: Style set to Default, `<html>` carries no kolbox and Get started measures Default's size; Kolbox, 24 high, Inter 11; the choice survives a reload; 0 `data-theme-variant` set by PreviewCard.

### 5.2 — Previews stop setting mono by hand
- The 74 preview files that type `kol-mono-*` or `font-mono` on stand-in content follow 1.1 where the text is a label and take `.kol-mono` where it is code or a path (1.5's table covers them).
- ButtonGroup's joined text cells take Kolbox's segmented look as its icon cells do; the 12 `SegmentedToggle` imports move to `ButtonGroup layout="joined"`.
- Acceptance: 0 `font-mono` in `showcase/src/previews`; on ContentItem under Kolbox the Grid and List cells compute sans and Kolbox's lit fill; 0 `SegmentedToggle` imports outside its own file.

### 5.3 — The dead theme words leave the call sites
- The about 240 `variant="kolbox"` and `variant="folio"` props, accepted and ignored since 2026-12-08, come out of every call site in this repo. Docs and comments say Style for the choice and Kolbox for the look.
- Acceptance: `grep 'variant="kolbox"\|variant="folio"'` over packages, showcase and apps prints 0.

## W6 — Close: the publish, the tickets, the estate

### 6.1 — Gates and the wide measure, last, on his yes
- `pnpm validate` and `pnpm measure:skins --all` run once, here, when he says. Changelog entries for kol-theme (BREAKING, look, on Kolbox) and kol-component.
- Acceptance: both clean; Default's computed values across the five control families equal the capture taken before W1.

### 6.2 — The six tickets close on the shipped versions
- Each ticket gets its resolution with the version cited, and moves to `done/`: TypeRoles on W1, KolboxComponentsNotAligned on W1 and W2, PillAndTag on 1.1 and 2.4, SizeNames on 2.1 and 2.5, KolboxColours on W3, SecondaryTone on W4 and 3.3. A ticket whose TALK is ruled "no change" closes on the doc that says so.
- Acceptance: 0 of the six left in `lobby/inbox/`.

### 6.3 — The estate hears it
- A ticket to kol-website (recheck `/d` against `/c` with its own `d-measure.mjs`, and move its 11 `kol-helper-*` labels only if 1.3 rules a new role), kol-fxr, kol-branding and each Kolbox app: what moves on their next bump (Input md and lg heights, the inverse surface, `inverted`, `.kol-mono`).
- Acceptance: one ticket per repo filed, each naming the version.
