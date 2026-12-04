# Plan — Color styles for the ink ladders; inverse leaves the code

**Raised:** 2026-12-03, him. Points verbatim: P1 *"I still think we have too many collections … tree row rail-docked oq label ink roles icon ..etc. are these really correct like this?"*; P2 *"but fg and oq would have the same steps no?"*; P3 *"but does this really represent the code?"*; P4 *"wouldnt it make more sense to use color styles for f.e. ink roles and fg styles?"*; P5 *"they are tokens yes they are also classes in the code its a 1:1 token to class"*; P6 *"they have inverse as well, but we dont need them since we started to use light and dark mode classnames?"*; P7 *"we might as well bring in ab ladder as well since its in code? and remove inverse from code if it can be set using theme?"*; P8 *"fold all of this into a new plan and park it because there are incoming tickets to deal with"*. Later the same day, on W1: P9 *"1.2 right, but those instances can set opposite mode for the same effect?"*; P10 *"Im talking about primary surface, opposite MODE like light mode dark mode … like i can set theme. like in figma."*; P11 *"so why would we use inverse surface? when we can just flip theme for those items"*; P12 *"right, it can exist, Im not saying it cant, im saying its a backup"*.
**Status:** BUILT 2026-12-03 on his go ("start plan /g"). W1 published as kol-theme 0.244.0 and kol-component 0.400.0. W2 and W3.1, 3.3 built in the library, not published. His steps left: 3.2 (remove the `fg`, `oq`, `ink-roles` collections) and the library publish. Decided for his review: the ink role styles (2.3); of the nine, MediaViewer's four set dark mode and the other five (ContentText's card, the inverted tone's hover and active) stay on the inverse surface, the backup; in `theme` the inverted tone's two mixes are `tone-inverted/hover-bg` and `tone-inverted/active-bg`; SiteHero's overlay is `surface/on-inverse` at 80 %, as the code's dark; the 8 inverse swatch tiles on Colors are in `_trash`; the six Styleguide Specimen washes take util `doc/section`. Library has no minimal or folio mode in `theme`, so those themes' ladders are not in Figma.
**Shape:** W › phase › list.
**Laws carried:** code wins; the library is a view of code. Tokens are variables, classes are styles, as type already is (`type` variables, text styles). Copy the code, never choose. Nothing deleted: Figma to `_trash` with a `_` name, code to `_tmp/`, published names leave as aliases on the 30-day ledger. Figma work goes to kol-figma-agent, one run at a time; code builds to kol-build-agent. A library write needs his own go; library publishes are his. No ticket to another repo without his word. Spell it color.
**How a phase closes:** measurable acceptance line first, then the one script count named in the phase, then one look by me.
**Time (estimates, nothing measured yet):** W1 one kol-build-agent run, about 1 hour, then a publish of kol-theme and kol-component. W2 one kol-figma-agent run, about 45 minutes. W3 one run, about 45 minutes; the count of bound layers is not read yet and sets the real time.
**Order:** W1 stands alone. W2 before W3. 3.3 waits for W1 to ship.

---

## What was read, 2026-12-03

**Code** (`packages/theme/kol-opacity.css`, `kol-opaque.css`, `kol-color.css`):
- Eight ladders, 16 steps each (`01 02 04 06 08 12 16 24 32 40 48 64 72 80 88 96`): `fg`, `oq`, `fg-ab`, `oq-ab`, `fg-inverse`, `oq-inverse`, `fg-ab-inverse`, `oq-ab-inverse`. Each step is a token (`--kol-fg-04`) and has `text-`, `bg-` and `border-` classes.
- Eight ink role tokens over the `fg` ladder: `--kol-fg-subtle` 24, `meta` 48, `body` 64, `lede` 72, `strong` 80, `shout` 88, `scream` 96, `emphasis` = `--kol-surface-on-primary`. No role classes in the theme CSS; `text-fg-emphasis` is the only one source uses (38 times).
- Uses in `packages/*/src` and `apps/*/src`: `fg` 1031, `oq` 325, `fg-ab` 8 (plus 2 in component CSS), `oq-ab` 3 (`kol-base-tokens.css`), `fg-inverse` 7 (`MediaViewer.jsx`, `ContentText.jsx`), `oq-inverse` 2 (the inverted tone's hover and active, `kol-components-molecules.css` 2292 and 2296), both `ab-inverse` ladders 0.
- Consumers: kol-fxr 4 inverse and 2 `ab`; kol-monitor 4 inverse; kol-website, kol-mirror, kol-atlas, kol-branding 0.
- `.bg-surface-inverse` (`kol-color.css` 639) re-declares the `fg` ladder against `--kol-surface-on-inverse`, 15 of the 16 steps (72 is missing). It does not re-declare `oq`.

**Library** (`❖ kol-ds-ui--library`, 22 collections after he removed `doc`):
- `fg`: one variable `fg/bg`, ten modes 01 to 40, each pointing at `theme` `fg/NN`. `oq`: the same over `theme` `oq/NN`. `ink-roles`: one variable `ink`, eight modes pointing at `theme` `fg/NN` (emphasis at `surface/on-primary`).
- `theme` already holds `fg/NN` and `oq/NN` for all 16 steps, most of `fg-inverse` and `oq-inverse`, and five `ab` variables (`fg-ab/12`, `fg-ab/24`, `oq-ab/04`, `oq-ab/96`, `oq-ab/100`).
- No color styles in the file today.

**Settled in talk, not phases:** the other switch collections stay (`tone`, `icon`, `kbd`, `table`, `tabs`, `menu`, `rail-docked`, `label`, `row`, `tree`, `weight`): each mode is a prop or state a component has in code. Merging `fg` and `oq` into one collection is dropped; the styles replace both.

---

## W1 — Inverse ladders leave the code; a part sets its mode (P6, P7, P9 to P12) — BUILT 2026-12-03

His ruling (P9 to P12): a part that must read against the page sets its MODE, light or dark, on itself, as a Figma frame does, and draws that mode's primary surface and plain ladders. The inverse surface can exist; it is the backup, for a part that has to flip by itself. It is not touched here.

### 1.1 — A nested mode inherits the theme
- Cause: the theme blocks in `kol-color.css` match only an element that carries both `data-theme-variant` and the mode, so a nested `.dark` under a kolbox page draws the default theme's dark. Figma inherits the theme and switches only the mode.
- A nested `.light`, `.dark` or `data-theme` under a `data-theme-variant` ancestor takes that theme's values for its mode. kolbox, minimal and folio; the system-follow mirrors stay as they are.
- **Acceptance:** under each of the three themes, in both page modes, a nested `.dark` and a nested `.light` compute the same `--kol-surface-primary`, `--kol-surface-on-primary`, `--kol-fg-NN` and `--kol-oq-NN` (16 steps) as that theme's own page in that mode (script: 0 differences).

### 1.2 — The nine instances set their mode
- Cause: nine places name an inverse token to read against a ground the page's mode does not give.
- `MediaViewer.jsx` (lines 37, 93, 137), `ContentText.jsx` (card, line 106) and the inverted tone's hover and active (`kol-components-molecules.css` 2292, 2296). Each sets its mode on its own element and takes the plain `fg` and `oq` steps. Read at build which of them is always one mode (over media) and which must follow the page; one that must flip by itself keeps the inverse surface, the backup, and is named in the phase's close.
- **Acceptance:** `grep -rE "(fg|oq)(-ab)?-inverse-[0-9]+" packages/*/src apps/*/src packages/theme/kol-components-*.css` returns 0; one look at each of the nine in light and dark, default and kolbox.

### 1.3 — The four inverse ladders retire
- `fg-inverse`, `oq-inverse`, `fg-ab-inverse`, `oq-ab-inverse`: 64 tokens and their `text-`, `bg-` and `border-` classes move to an alias file on the 30-day retirement ledger.
- kol-fxr (4) and kol-monitor (4) still use them; a ticket to either needs his word.
- **Acceptance:** one ledger row per ladder; the four ladders are defined only in the alias file (grep); full build green.

## W2 — Colors in the library the way type already is (P3, P4, P5, P7) — BUILT 2026-12-03

### 2.1 — `theme` holds every token of the four kept ladders
- Cause: the library took the ladders piecemeal, so `ab` is five variables where the code has 32.
- `fg`, `oq`, `fg-ab`, `oq-ab`, 16 steps each, plus the eight role tokens named as the code (`fg/subtle` … `fg/emphasis`, each an alias of its step). Values copied from the CSS per theme, never picked. `oq-ab/100` is not one of the 16 steps: read at build what it is for.
- **Acceptance:** script diff of `theme` against the CSS: 64 step variables and 8 role variables, 0 missing, 0 mismatched in any mode.

### 2.2 — Color styles are the classes
- 64 color styles, `fg/NN`, `oq/NN`, `fg-ab/NN`, `oq-ab/NN`, each bound to its `theme` variable. One style per token serves fill, text and stroke, where the code has three classes.
- **Acceptance:** 64 paint styles, each with one paint bound to the same-named `theme` variable (script count).

### 2.3 — Ink roles as color styles (P4) — TALK
- Eight styles bound to the role variables of 2.1. For his ruling: the code has role tokens but no role classes, apart from `text-fg-emphasis`, so by the token-to-class rule these eight styles have one class behind them.
- **Acceptance:** 8 paint styles, mapping equal to `docs/documentation/01-foundations/10-opacity.md` (script).

## W3 — The three switch collections go (P1, P2, P3) — BUILT 2026-12-03

### 3.1 — Layers on `fg/bg`, `oq/bg` and `ink` move to the styles
- Cause: the three collections are a switch layer that exists only in Figma; code has no step switch, you write the token.
- Every layer bound to one of the three takes the color style of the step its mode resolves to today. The run starts by counting the bound layers per page.
- **Acceptance:** 0 nodes bound to a variable of `fg`, `oq` or `ink-roles` on every page, `_trash` included (script count); one screenshot per page touched.

### 3.2 — He removes `fg`, `oq` and `ink-roles`
- His GUI step after 3.1. The library goes from 22 collections to 19.

### 3.3 — The inverse variables leave `theme` — after W1 ships
- Layers on `theme` `fg-inverse/*` and `oq-inverse/*` move to the plain step on a frame set to the other mode, as the code now does; then the variables go.
- **Acceptance:** 0 nodes bound to an inverse variable (script count); `theme` holds no `*-inverse/*` variable.

## His steps
- A go per W (W1 is code; W2 and W3 are library writes).
- After W1: publish of kol-theme and kol-component is mine once verified; his word on tickets to kol-fxr and kol-monitor.
- After W2 and W3: one publish of `❖ kol-ds-ui--library`, then remove the three collections.
