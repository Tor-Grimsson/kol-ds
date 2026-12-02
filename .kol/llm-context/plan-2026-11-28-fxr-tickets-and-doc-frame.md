# Plan — kol-fxr's six tickets and the Figma doc frame rule

**Raised:** 2026-11-28, the user: *"Do the fxr tickets and figma doc frame rule for atlas"*. Points verbatim: the seven entries in `lobby/inbox/` (KolboxAccentBlueAndSecondary, KolboxCaretOnePxLine, KolboxDropdownOpensUnder, KolboxInputPlainTextField, KolboxTooltipDelayAndSize, PromptEnterReopensItsOpener, FigmaDocFrameRule).
**Status:** W1 and W2 built — 2026-11-29. kol-theme 0.228.0, kol-component 0.382.0. Open: nothing; the library-wide section sweep was dropped on his word.
**Shape:** W › phase › list.
**Laws carried:** kolbox is a theme, never a name for a part (the user, 2026-11-28: *"its just a component in a style.. kolkbox is A THEME"*), so it is "Dropdown in the kolbox theme" everywhere, and new props and tokens are generic, never kolbox-named. `variant` is the only word. Tailwind first. The other themes (kolcore, minimal, folio) are unchanged unless a phase says otherwise. Code builds go to kol-build-agent, Figma to kol-figma-agent, one Figma agent at a time. Each ticket closes the turn its version is live on the registry, and the version is named in the return.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.
**Time:** W1 is two kol-build-agent runs (1.1 to 1.3, then 1.4 to 1.6), about 3 hours with publishes. W2 is one kol-figma-agent run plus a skill edit, about 1.5 hours. Total about 4.5 hours, three agent runs.

---

## W1 — Base parts in the kolbox theme match Figma (kol-fxr) — BUILT 2026-11-28, kol-theme 0.228.0 and kol-component 0.382.0

### 1.1 — Two accents: blue primary, yellow secondary (KolboxAccentBlueAndSecondary) — BUILT 2026-11-28
- kol-theme `kol-color.css`, the kolbox dark, light and system-light blocks: `--kol-accent-primary` is the repo's own blue, not Figma's (the user, 2026-11-28: *"do we have a blue somewhere in the repo thats a good match? so we dont copy figma complete"*): dark `#3b82f6` (the value of `--kol-ctl-led-blue`), light `#1d4ed8` (the value of the base `--ui-info`), `--kol-accent-on-primary` `#ffffff`. Decided for review. New `--kol-accent-secondary` `#fabd2f` / `#9c4a1e` and `--kol-accent-on-secondary` `#1d2021` / `#f9f5d7`, plus `-secondary-strong`, `-secondary-tint` and `-secondary-tint-soft` mixed the way the primary's are.
- A generic `accent="primary" | "secondary"` prop (default `primary`) on every base part that reads `--kol-accent-primary`: Button, ButtonSplit, ToggleSwitch, ToggleCheckbox, Slider, TabsRow, the focus ring, Menu's tick and the rest that a grep finds. The cause is one: parts read the primary token by name. So the fix is one mechanism, `data-accent="secondary"` remapping the primary tokens to the secondary ones on that part, not a rule per part.
- In themes with no secondary defined, the secondary falls back to the primary.
- **Acceptance:** in kolbox dark, `<Button tone="primary">` computes background `rgb(59, 130, 246)` with white text. With `accent="secondary"` it computes `rgb(250, 189, 47)` with `rgb(29, 32, 33)` text. Every part in the grep carries the prop. kolcore, minimal and folio compute the same `--kol-accent-primary` as before (script reads all four).

### 1.2 — Chevrons on the 1 px line (KolboxCaretOnePxLine) — BUILT 2026-11-28
- Dropdown's caret and ButtonSplit's menu half, in the kolbox theme, take `.kol-kolbox-icon`'s non-scaling 1 px stroke instead of the scaled 3.75-in-24 line.
- **Acceptance:** both chevrons draw 6 by 3 with a computed on-screen stroke of 1 px at 1x (`vector-effect: non-scaling-stroke`, `stroke-width` 1).

### 1.3 — Dropdown's list opens under its button (KolboxDropdownOpensUnder) — BUILT 2026-11-28
- The cause is that Dropdown in the kolbox theme places its list like a system select, current row over the button, and `align` never reaches that path. Route the theme through the anchored placement that `Menu` already uses.
- Under the button, 4 apart, and flip over it when there is no room under. `align` picks the left or right edge.
- **Acceptance:** opened mid-page, the list's top is the button's bottom + 4 and the button stays fully visible. Opened at the viewport's bottom, the list's bottom is the button's top − 4. `align="right"` puts the list's right edge on the button's right edge (±0.5).

### 1.4 — Input carries plain words (KolboxInputPlainTextField) — BUILT 2026-11-28
- `md` with no `iconLeft`: `px-2`. With a glyph it is unchanged.
- `sm` stays mono for values and takes sans 11 / 16 with a `text` prop. Decided for review: an explicit prop over guessing from `type` and `onCommit`, because guessing would move every existing `sm` text field that holds a hex.
- **Acceptance:** `<Input size="md" />` in the kolbox theme has its text 8 from each edge. `<Input size="sm" text />` computes sans 11 / 16. `<Input size="sm" />` still computes mono.

### 1.5 — Tooltip waits and sits like Figma's (KolboxTooltipDelayAndSize) — BUILT 2026-11-28
- `TooltipKolbox`: opens after 1000 ms of rest (pointer or focus) and closes at once on leave, press or blur. Within 500 ms of a shown tip, the next trigger opens at once. A `delay` prop (default 1000).
- Box 24 high, padding 4 by 8, radius 5, ground `#1e1e1e` as a kolbox-theme token (not a raw hex in the part), text 11 / 16 at weight 450 with 0.005em tracking. A 14 by 7 point toward the control. Under, 6 clear and centred, and over when there is no room. Figma's two-layer shadow.
- **Acceptance:** not in the DOM at 600 ms, present by 1200 ms (script). Measured box 24 high and the gap 6. Hover-along within 500 ms opens under 50 ms. Closes on a 30fps recording of a hover along a toolbar row, watched. Other themes' tooltips unchanged.

### 1.6 — Prompt's Enter does not press its opener (PromptEnterReopensItsOpener) — BUILT 2026-11-28
- The cause is that `Modal.jsx` submits on Enter's keydown (line 174) and hands focus back while the key is still down, so the opener button takes the keyup or repeat. Submit on keyup of an Enter whose keydown began inside the prompt. This covers confirm and alert too.
- **Acceptance:** a Playwright test opens a prompt from a Dropdown button, types, and presses Enter. The prompt resolves with the value and the Dropdown's list is not in the DOM 300 ms later.

---

## W2 — The Figma doc frame rule (kol-atlas's FigmaDocFrameRule)

### 2.1 — The rule and the audit (built 2026-11-28)
- `~/.claude/skills/kol-figma/SKILL.md` §5 states the tree from the ticket: frame › Header, Wrapper (24) › Specimen (gap 40) › masters + floating Annotation, then Footer. It covers both cases (a set carries padding 64, gap 64, fill and dashed stroke, or Specimen carries them for separate components). No Grid, no Column, and nothing as hex.
- `kol-figma/scripts/audit.js` fails a doc frame with a `Grid` or `Column` layer, an Annotation not set to ignore auto layout, or a raw colour on a doc part.
- **Acceptance:** the audit run on a fixture with each fault reports each one (3 of 3), and reports 0 on the rebuilt frame from 2.2.

### 2.2 — library--util parts and one rebuilt frame (kol-figma-agent) (built 2026-11-28)
- Measure his reference first (library--atlas `RPirjavYkZlqZ4nRCWxihb`, node `763:3176`).
- `❖ library--util`: Annotation master 64 tall with 16 top padding. Header, Footer, Annotation and the keyline guides bound to doc variables (a hidden `doc` collection: `doc/annotation`, `doc/keyline` and `doc/section`, one per colour, not per role).
- `❖ library--kol-ds-ui`: one doc frame rebuilt on the rule, its sections on `doc/section` with no stroke.
- **Acceptance:** a read of the util doc parts returns 0 raw fills and strokes. The rebuilt frame's layer tree matches the ticket's tree layer for layer. `audit.js` is green on it.
- Nothing returns to kol-atlas: it keeps its own doc parts (LAW rule 23). Close the ticket on the skill version and the two file reads.
