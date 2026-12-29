# Plan — cut the colour names

**Raised:** 2026-12-16, the user, after plan-2026-12-16-colour-tokens closed at 675 names. Verbatim: *"thats the biggest anti climax ever, you understand what we are trying to do? IDENTIFY USELESS COLOR DEFINITIONS... we can not possibly need 675 names on 112 hex values?"*
**Status:** built and published 2026-12-16: 675 names to 399 (kol-theme 0.295.0, kol-component 0.455.0, kol-framework 0.89.0). Open: the old names five repos still read (tickets `OldColourNames-*`); Figma is plan-2026-12-16-figma-colour-cut.
**Shape:** W › phase › list.
**Goal:** 675 names to about 300. The number is the measure; a phase that does not lower it is not in this plan.
**Laws carried:** nothing is deleted (`_local/retired/NNN-<what>/`, an INDEX row); no colour changes on screen outside the grey merge; parts name roles, never ladder steps (`validate:colour-roles`); docs in the same change.
**Order:** W1, W2, the greys, W3, W4 in one run. The publish waits on his yes.
**How a phase closes:** on its measurable acceptance line. The full validate runs once, in W4.

## The cause

Measured by `_local/retired/407-theme-css-versions/281-colour-cut/reach.mjs`: it starts from every rule, part and app in the estate and follows each `var()` down, so a name counts as used only when something drawn ends at it.

| | names | drawn by something | not drawn by anything |
|---|---|---|---|
| Strength ladders (`fg`, `oq`, all copies) | 203 | 51 | 152 |
| Part names (`--kol-menu-*`, `--kol-btn-*`) | 246 | 231 | 15 |
| Roles (surface, accent, line, status, palette) | 123 | 89 | 34 |
| Bases | 92 | 80 | 12 |
| Reader | 11 | 9 | 2 |
| **All** | **675** | **460** | **215** |

- **The check that should catch this excuses it.** `scripts/scan-theme-unused.mjs` has a KEEP list that passes every ladder step, every old name and every name with kolbox or folio in it.
- **Of the 460 drawn, 198 are only a second name for another name**, the same in every theme, set by no app: `--kol-codeblock-bg` is `--kol-ui-field`, `--kol-check-on-bg` is `--kol-accent-primary`. 145 are part names, 44 roles, 9 ladder.
- **Retired names stay as aliases**, so a retirement never lowers the count, even where no repo reads the old name.

## W1 — Names nothing draws

### 1.1 — The dead ladder copies
- The 152 steps go, with their `bg-`, `text-`, `border-` and `hover:` classes. Most are the always-black, always-white and inverse copies.
- The main `fg` and `oq` steps in use stay, and so do the text roles (`--kol-fg-body`, `-meta`, `-subtle` and the rest).
- The few live steps on the copies (`fg-ab-08`, `-24`, `-48`, `oq-ab-96`, `-100`, `fg-absolute-80`, `oq-absolute-96`, `oq-absolute-inverse-96`, `fg-inverse-80`, `oq-inverse-48`) have their readers moved to a role or a main step with the same computed value. Where none matches, the step stays.

### 1.2 — The dead roles, part names and bases
- The other 63 go: the old `--kol-neutral-*`, the tile ink names, the second accent's unread names, the unused surface inverses, `--kol-folio-*` leftovers, and the bases only they read.
- Names built in code are held until traced: `--kol-palette-brown`, `-magenta`, `-light-gray`, `-neutral` and their bases. One with no caller in any repo goes too.

### 1.3 — No alias where nobody reads
- A name with no reader in any repo under `~/dev/projects` goes without an alias: a retirements row and a BREAKING line only.
- The three old names still read (`--kol-accent-secondary`, `--kol-accent-on-secondary`, `--kol-neutral-980` and any like them) keep the alias, with a ticket to the reader.

Acceptance: `reach.mjs` counts 0 undrawn names apart from the aliases 1.3 lists by name and reader; the total is 475 or lower.

**Built 2026-12-16 (1.1 to 1.3).** `reach.mjs` (now also following names built in code, `--kol-palette-${hue}` and `kol-*-${x}` classes): 675 names to **474**, **0** undrawn; distinct computed colours 494 to 311, hex literals in kol-theme 117 to 114. 201 names left: 152 ladder steps with 530 unread classes, the rest in the theme changelog and the retirements history. Moved: `--kol-surface-sunken` (light) reads `--kol-surface-ab-split`, equal to `--kol-oq-ab-100` in all six scenes; no other live copy step equals a role or main step, so `fg-ab` 08, 12, 24, 48, `oq-ab-96`, `fg-absolute-80`, `oq-absolute-96`, `oq-absolute-inverse-96`, `fg-inverse-80` and `oq-inverse-48` stay. Held palette names are live (WindowSwatches in kol-fxr draws brown, magenta, neutral and light-gray), as are `--kol-glass-*-fill` (`kol-float-${s}`), `--kol-tabs-track-md-bg` (`kol-tabs-track--${md}`) and `--kol-fg-ab-12` (`kol-icon-frame-${variant}`). 1.3 aliases kept, by reader: `--kol-neutral-980`, `-076` (kol-website apps/web-cli), `--kol-accent-secondary`, `-on-secondary` (kol-branding kol-brand, kol-brand-template), `--kol-fg-inverse-80`, `--kol-oq-inverse-48` (kol-website). Proof: the 1,815 names left compute the same in all six scenes on one blank page (`_local/retired/407-theme-css-versions/281-colour-cut/names.mjs`, `names-before.json`, `names-after.json`). Files as they were: `_local/retired/235-colour-cut-w1/`.

## W2 — Second names for the same thing

### 2.1 — Part names that only repeat a role
- The 145 go: the part's rule reads the role itself.
- A name stays only when a theme gives it a different value or an app sets it. The scan finds 84 of the first kind.

### 2.2 — Roles that only repeat a role
- The twins go: `--kol-color-absolute-white` beside `--kol-color-ab-white` beside `--kol-color-white`, `--kol-canvas-accent`, `--kol-ui-help-ink`, `--kol-ui-meta-ink` and the like. One name per meaning.
- The four status colours and Tailwind's `--color-*` names stay, because utilities are built from them.

Acceptance: `reach.mjs` counts 0 names whose value is one other name in every theme, outside the status colours, `--color-*` and names an app sets, listed; the total is 320 or lower.

**Built 2026-12-16 (2.1, 2.2), stopped short of 320.** 63 names go (57 part and role names onto the name they repeat, `--kol-input-icon-color` and `--kol-playback-ink` onto `--kol-ui-icon`, `--kol-ui-help-ink` and `--kol-ui-lead-ink` onto `--kol-ui-meta-ink`, and four late ones); with the greys, `reach.mjs` counts **399**. Proof: each replaced name against its replacement at the element that declares it, six scenes, 0 unequal of 708 checks; all 1740 remaining names compute the same as before in the six scenes. 144 names still repeat one other name, and each is held by a rule: another repo reads or sets it (29), a skin or a part gives it a different value through a fallback or a bare read (71), it names a ladder step, which a part may not read (20), it names a base (5), it is a status colour or a Tailwind `--color-*` (14), code sets it (3), or it re-points the accent inside the canvas (2). 320 needs those rules bent.

## W3 — The count cannot grow back

- `scan-theme-unused.mjs` loses the three KEEP rules that excuse colour names, and uses the follow-the-reader method of `reach.mjs`.
- It also fails on a new name that only repeats another, and prints the total.

Acceptance: an unread colour name added to the theme fails the check, and so does one that only repeats a role; the check passes on the tree W2 leaves.

**Built 2026-12-16.** `scan-theme-unused.mjs` traces colour names from used rules, code and Tailwind utilities; KEEP no longer excuses a colour; a colour that only repeats a role fails unless a rule above holds it or it is an alias another repo reads with a ledger row. Proof: `--kol-w3-probe-unread` and `--kol-w3-probe-repeat` added, the check failed on both (exit 1), taken out, the check passes on the tree (exit 0; 415 colour names by its count, 0 undrawn, 0 repeats).

## Greys nobody can tell apart — ruled 2026-12-16: merge

The three themes hold 54 greys. 15 of them sit within a hair of a neighbour: `#f8f8f8`, `#fafafa` and `#fcfbf8` in default, `#1e1e1e` and `#212121` in kolbox. They merge, 54 to 39, the value with the most readers kept. It is the only part that changes a pixel.

Acceptance: no two greys of a theme are closer than 0.02 in OKLab; every merged grey moves by less than 0.02.

**Built 2026-12-16.** 48 base greys to 36: 12 merged, the largest move 0.0195. Three pairs stay closer than 0.02, each by a rule: pure white and `#fafafa` (the pole does not move, and `#fafafa` onto it would move `#f8f8f8` past 0.02), kolbox `#f2f2f2` and `#eeeeee` (canvas, track and field would be one colour), kolbox `#212121` and `#1e1e1e` (the dark surface and the tooltip would be one colour). Typed hexes in kol-theme 114 to 102.

## W4 — Ship

- No reading of the previews (his word, 2026-12-16: *"thats way to intense"*). Each name that is replaced is compared with its replacement on one blank page holding the theme, in the six scenes: the two values must match before the old one goes. One browser look at the end, a handful of screens, light and dark.
- The showcase's colour and tokens pages list only what is left. Docs: `01-tokens.md`, `02-color.md`, `10-opacity.md`, the generated lookups, changelogs, retirements.
- The full validate once. The publish on his yes: kol-theme, kol-component and any package whose source changed, BREAKING.

Acceptance: every replaced name equals its replacement in all six scenes, outside the grey merge; all gates clean; the report gives names and hexes before and after from the same script.

## PARKED

- Figma: the variables follow the code once this ships, so the list he saw there shrinks with it. The Sets page (332:114) is dated 2026-11-08 and lists 18 parts as not drawn; it is rebuilt or retired in that plan.
- Sizes, gaps and shadows have the same habit of part names repeating a role. Not this plan.
