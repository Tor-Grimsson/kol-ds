# SelectionHeadSplitAndFigmaGaps — kolbox: what fxr's plan 95 could not draw from KOL

**Staged:** 2026-12-05 · from a kol-fxr session (plan 95, `.kol/llm-plan/95-after-the-tickets.md`), on kol-theme 0.253.0, kol-component 0.406.0, kol-icons 0.78.0
**His word, 2026-12-05:** on the selection head, *"wrong component and the labels are in the way. figma does it right placing labels under so its not in the way. its also supposed to be a split button"* and *"look at icons in figma vs. ours, small and incorrect fill"*; on focus, *"FUCKING FOCUS RING!! … figma does not have it"*; on Home's head, *"the chevron is too big"*. fxr holds no local patch on a KOL control (plan 95's law), so each gap is a row here.
**How each row was checked:** kol-fxr's built app (`vite preview`), kolbox dark, Chrome, 1440 by 900 at 2x; scripts and pictures in `~/dev/projects/kol-fxr/_local/tmp/048-plan-95/`. Figma's side is his pictures in `~/dev/projects/kol-fxr/_local/tmp/043-plan-94-references/` and the four he sent 2026-12-05.

## What is asked

| # | Part | Built today, measured | Asked |
|---|---|---|---|
| 1 | `ButtonSplit` `iconOnly`, the two tooltips | both open left of the button, over the rail's title: button 89 to 121 down, label 93 to 117 down, ending at 1337 where the button starts at 1343 (`tip.mjs`). It has no placement prop | a `tooltipPlacement` (fxr passes `bottom`), or bottom as kolbox's default. A plain kolbox icon `Button` in a `Tooltip placement="bottom"` opens under at 123 |
| 2 | `ButtonSplit` `iconOnly variant="action"`, its size | main 32 by 32, the chevron half 16 by 32 | a 24 rung: main 24 by 24, chevron 16 by 24, the 16 glyph, as Figma's selection head (his picture, the Boolean operations split beside 24 icon buttons). fxr's head buttons are 24, so the split stands 4 above and below them |
| 3 | kol-icons, Edit object | no icon; fxr draws `vector-nodes` (a circle with four nodes) | Figma's Edit object: a square outline with a node on each corner |
| 4 | `MenuTrigger chevron` under kolbox, the chevron | 7 by 4 with its stroke (path 6 by 3, stroke 1.25), 62 lit pixels at 2x | Figma's Home head chevron: 5 by 3.5 with its stroke, 36 lit pixels at 2x (picture 17). There is no size variable |
| 5 | kol-icons `collapse-layers` | the glyph 12.5 by 10 in its 16 box | Figma's (picture 11) 14 by 10. Low: 1.5 narrow |
| 6 | kol-icons, auto layout's flows | none; fxr draws `layout`, `arrow-down`, `arrow-right`, `grid-two-by-two` | Figma's four (picture 15): free form (two squares and a circle), vertical (two squares, an arrow down), horizontal (two squares, an arrow right), grid (four squares) |
| 7 | `Input` under kolbox, a mode menu and a tag | no such shape; fxr keeps W and H plain and puts two `Dropdown` rows under them | Figma's W field with a ⌄ that opens Fixed, Hug, Fill, and the H field with the mode as a quiet tag at its end ("Hug"); the gap field with a ⌄ (picture 15) |
| 8 | `OriginPicker` as auto layout's alignment | nine dots, the picked one accent | Figma's nine-point box (picture 15): the picked point draws the three bars of the flow's direction, and the box is two field rows tall |
| 9 | kolbox, the focus ring | Chrome rings a control the pointer pressed as soon as any key follows: 311 controls pressed on four screens, 0 rings on the press, a ring on each after one key (`focus.mjs`, first run) | his ruling: a ring on Tab only. fxr now sets `data-pointer-focus` on `<html>` from a pointer press until Tab, and one rule `[data-pointer-focus] :focus-visible:not(input, textarea, select, [contenteditable]) { outline: none }` (`src/editor/lib/pointerFocus.js`, `src/editor/kolbox.css`). Asked: kolbox carries the rule and the listener, as it carries `data-focus-returned` |
| 10 | kolbox palette, three label colours | no keys; fxr's `src/typelab/views/GlyphCell.jsx` holds `brown #a67a33`, `magenta #fa5cab`, `light-gray #bfbfbf`, none of them measured | three palette keys for Glyphs' label colours brown, magenta and light gray, light and dark. fxr has not measured Glyphs' own values; the three hex values are what it draws today |

## What fxr does until then
- Rows 1 and 2: `HeadSplit` in `src/editor/shell/properties/parts.jsx` draws the split as KOL ships it (32 tall, labels left).
- Rows 3, 5, 6: the nearest KOL names.
- Rows 7, 8: the section as it was, less what plan 95 1.7 could build from KOL (four flows, Wrap, per-side padding).
- Row 9: the listener and the rule above, fxr's to delete on return.
- Row 10: the three hex values.

## Done when
Each row ships in a version fxr can pin, or is answered no with the reason. On return fxr swaps the names, passes the props, deletes `pointerFocus.js` and its rule, and measures each row again in its built app.

## Build note 2026-12-05 (rows 3, 5, 6)
Each glyph measured pixel by pixel from his pictures at 2x (grid prints and numbers in kol-ds-ui `_local/tmp/139-ticket-icons/`), scaled by 1.5 to the 24 grid; picture beside ours in `_local/screenshots/008-ticket-icons-measured.png`. Unreleased, in kol-icons' Editor set, group `design`.
- Row 3: fxr swaps `vector-nodes` for `edit-object`. Figma's 12 by 12 in the 16 box, ours 12 by 12 (18 by 18 in 24): four round nodes of 4 outer on a square of 8, 0 of 224 lit pixels differ at 2x.
- Row 6: fxr swaps `layout`, `arrow-down`, `arrow-right`, `grid-two-by-two` for `flow-free`, `flow-vertical`, `flow-horizontal`, `flow-grid`. Each Figma's 12 by 12, ours 12 by 12: squares 5 outer with a 2 px corner (24 grid), gaps 2, one arrow; 12 to 16 lit pixels differ per glyph, all on the square corners. Free form in picture 15 is three equal rounded squares, not two squares and a circle, and is drawn so.
- Row 5: `collapse-layers` and `collapse-all` measure 14 by 10 in the 16 box with their stroke (21 by 15 in 24), Figma's picture 11 reads 14 by 10 (28 by 20 at 2x). No change; done with the redraw already in the tree.

## Build note 2026-12-05 (rows 7, 8, 10)
Measured from picture 15 at 2x (the field 48 px = 24, so 2x); scripts, numbers and pictures in kol-ds-ui `_local/tmp/024-ticket-input-origin/`. Unreleased. His four pictures of 2026-12-05 are not on disk in `048-plan-95/`; picture 15 is the source for both rows.
- Row 7: a new molecule `InputMode` (kol-component), not props on `Input`: Input is an atom and an atom may not import `Menu` (placement rule 2, `validate:taxonomy`); it is built as `PasswordInput` is, an Input with a control in `slotRight`, and every Input prop passes through. Props: `modes` (strings or `{ value, label }`), `mode`, `onModeChange(value)`, `modeTag` (boolean).
  `<InputMode size="sm" prefix="W" value={w} onCommit={setW} modes={['Fixed', 'Hug', 'Fill']} mode={wMode} onModeChange={setWMode} />`
  `<InputMode size="sm" prefix="H" value={h} onCommit={setH} modes={['Fixed', 'Hug', 'Fill']} mode="Hug" modeTag onModeChange={setHMode} />`
  Figma: W's chevron 6 by 3.5 at 1x with its line, its centre 12.75 from the field's right, in the value's ink (255); ours the 12 `.kol-chevron` (6 by 3 glyph, kolbox 1px line), centre 14 from the right under kolbox (8 in plus half the 12 box). H at Hug: the tag "Hug" in the value's ink (255) and the number in the letters' ink (195), so the tag is the value's ink and type and the value takes the affixes' ink (`--kol-input-affix-color`, kolbox oq-64), not the tag in the meta ink. The value stays editable (typing a number in Figma's H turns it to Fixed: the caller's `onCommit`). The tag opens the same menu. The gap field's chevron sits behind a 1 px rule in its own 24 square in Figma; not drawn (no new border without his word): it is the same ⌄ as W's.
- Row 8: `OriginPicker flow="horizontal" | "vertical"`.
  `<OriginPicker flow="horizontal" value={align} onChange={setAlign} ariaLabel="Alignment" />`
  Figma's box 88 by 56 (its column's width, 24 + 8 + 24); ours its cell's width and `calc(var(--kol-ctl) * 2 + var(--kol-spacing-2))`, 56 under kolbox, 1 in at the sides and 4 at top and bottom (Figma's point centres 12.25, 27.75, 43.25 down and 15.25, 43.75, 72.25 across; ours 12, 28, 44 and 15.3, 44, 72.7). Bars: 2 wide, 2 apart, 7, 10 and 5 long, round ends, measured and built equal (0 difference); the group's top sits 8 below the box's top in Figma, 7 in ours. Dots 2 by 2, Figma 136 on a 56 ground: oq-48 (kolbox dark draws 143; oq-40 draws 119). The ground is the field's (Figma's box is its fields' fill). The bars' colour reads #8CC2F3 in Figma; ours the accent, as the default picker's picked dot (kolbox dark #3B82F6): no KOL token near it.
- Row 10: no, not now. KOL ships measured colours, and none of fxr's three hex values (`#a67a33`, `#fa5cab`, `#bfbfbf`) is measured. When fxr measures Glyphs' own label colours in Glyphs' light and dark appearance, send six values: brown, magenta and light gray, each in light and in dark. They become `--kol-palette-brown`, `--kol-palette-magenta` and `--kol-palette-light-gray` beside the existing keys in kol-theme `kol-color.css` (blue, green, orange, purple, red, teal, yellow, neutral, with `-light` tints and `-ink` inks), set for kolbox light and dark.

## Build note 2026-12-05 (rows 1, 2, 4, 9)

Measured on the showcase (own dev server, Chrome, 1000 by 700 at 2x, dark), the controls mounted on a page with and without `data-theme-variant="kolbox"`; script and pictures in kol-ds-ui `_local/tmp/140-ticket-split-focus/`. Unreleased; the versions come with the release.

| # | Built | Measured | fxr on return |
|---|---|---|---|
| 1 | `ButtonSplit` `tooltipPlacement` (Tooltip's `placement` values), passed to both halves. Unset, the Tooltip reads `--kol-tooltip-placement` where its trigger sits; kolbox sets `bottom` on `.kol-btn-split--icon` (a value, ARCHITECTURE §8, as `--kol-tooltip-delay`) | inside a `[data-rail]`: kolbox no prop, both tips under the split; `tooltipPlacement="left"`, both left; default theme no prop, both left as before | passes nothing (kolbox's default is bottom), or `tooltipPlacement` where it wants another side |
| 2 | `ButtonSplit iconOnly size="sm"`: the 24 rung (any other size, and the default `md`, the 32) | sm: main 24 by 24, ⌄ 16 by 24, glyph 16 by 16; md: 32 by 32, 16 by 32, glyph 22, unchanged | `HeadSplit` passes `size="sm"` and drops `iconSize={16}` |
| 4 | `--kol-menu-trigger-chevron` (the glyph's drawing box, unset the Button chevron's) and `--kol-menu-trigger-chevron-stretch` (unset 1) on `.kol-menu-trigger` only; kolbox: box 16/3, stretch 1.25, the 1px non-scaling line. The icon's path is 2 to 1, so 5 by 3.5 needs the stretch: one size alone gives 5 by 3 | kolbox: path 4.00 by 2.50 plus the 1px line = 5.00 by 3.50; 38 lit pixels at 2x; default theme 11.4 by 6.1 with its 1.5 line, as before | nothing |
| 9 | kol-framework `installPointerFocus()` (beside `applyTheme`, the root's `data-theme` owner): `data-pointer-focus` on `<html>` from a pointer press until Tab; kol-theme draws no ring under it in kolbox, text fields left out (a checkbox's ring on its box included). Menu's `data-focus-returned` and its rule are retired (kol-ds-ui `_local/retired/139-focus-returned/`): a pointer press, Escape, the focus back on the trigger draws no ring | kolbox: Button, menu trigger, checkbox, ViewToggle pressed, then `j` and ArrowLeft: no ring on 4 of 4; Escape out of a pointer-opened menu: no ring; Tab: the next control rings (1px accent); a press again: gone; Input keeps its focus line and caret. Default theme as before (the Button rings after a key) | calls `installPointerFocus()` from `@kolkrabbi/kol-framework` once in `main.jsx` in place of its own, deletes `src/editor/lib/pointerFocus.js` and the `[data-pointer-focus]` line in `kolbox.css` |

ViewToggle draws no focus ring in either theme, by Tab or not; it was so before. Rings drawn as a box-shadow (`--kol-app-focus`: IndexRow, TocRow, Header's controls) are not covered by the rule; none is in fxr's measured four.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.254.0, kol-component 0.407.0, kol-icons 0.79.0 and kol-framework 0.76.0**. Rows 1 to 9 shipped as the build notes say, confirmed on the registry 2026-12-05; kol-fxr adopted them and measured each right in its built app (kolbox dark, Chrome, 1440 by 900 at 2x; build, checks, controls and docs:check green). Row 10 (three palette keys) is answered no until fxr measures Glyphs' six values, which fxr accepted.

**Remainder in kol-fxr:** none. Row 10 comes back as a new ticket of fxr's once Glyphs is measured.
