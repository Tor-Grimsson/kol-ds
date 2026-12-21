/**
 * THE two glyph ladders. One source for the sizes every icon-bearing control
 * resolves against.
 *
 * Plain constants, not hooks — they live here because src/hooks is the
 * taxonomy's only non-component folder (same reason as cssVar.js).
 *
 * The ladders split on ONE question: is there a label beside the glyph?
 *
 *   SOLO      an icon alone in a pinned square (22/24/32/40) — takes the room
 *   ADJACENT  an icon inside a step's line box, beside a label
 *
 * Stated in the DS before this file existed — ThemeToggle.jsx:40 ("solo
 * 16/20/24, the pinned-square pairing") and IconFrame.jsx ("the solo-glyph
 * ladder against the pinned squares"). This file is where they stop
 * being transcribed.
 *
 * Why it exists: the same two ladders were re-typed in four places
 * (Button, IconFrame, Input, Tag) and had already drifted. Button's icon-only
 * branch took the ADJACENT ladder — a 14px glyph in a 28px square where the
 * law says 16 — which is exactly what independent transcriptions produce.
 * framework 0.10.3 fixed the mirror of this bug (hop-bare took SOLO while
 * carrying a label) and nothing connected the two.
 */

/** Icon alone in a pinned square. Pairs with squares 22 · 24 · 32 · 40. */
export const SOLO = { xs: 16, sm: 16, 28: 16, md: 20, lg: 24 }

/** Icon beside a label, inside the step's line box. */
export const ADJACENT = { xs: 14, sm: 16, 28: 16, md: 16, lg: 18 }

/**
 * Indicator glyph — a caret/chevron that DECORATES a control rather than
 * naming it (a dropdown caret, a sort arrow). Pairs 1:1 with the control's
 * mono text step, one step under ADJACENT: an indicator never outweighs the
 * label it points at. Promoted 2026-08-09 — Table's sort chevron and
 * MenuDropdown's caret each hand-typed their number (MenuDropdown took the ADJACENT
 * step, the oversize the user called): two transcriptions, the folklore
 * threshold. */
export const INDICATOR = { xs: 12, sm: 12, md: 14, lg: 16 }

/**
 * Resolve a glyph size. `solo` picks the ladder; `size` indexes it.
 * Falls back to the md step so an unknown size never yields undefined.
 */
export function glyphSize(size, solo = false) {
  const ladder = solo ? SOLO : ADJACENT
  return ladder[size] ?? ladder.md
}

/** Resolve an indicator size. Separate helper — `solo` never applies. */
export function indicatorSize(size) {
  return INDICATOR[size] ?? INDICATOR.md
}

/**
 * Inset glyph — an icon alone in a cell that wants air round it: about 56% of
 * the pinned square (22/24/32/40), to the nearest even number (a 24 cell takes
 * 14, a 20 cell 12). Opt-in, never a default: SOLO stays the default for a
 * pinned square. Read today by RailSwitcher (md, its 32 tile) and the media
 * explorer's header frames and tool groups (sm; the groups as literals in
 * kol-theme, CSS cannot read this). Half the cell was tried first and read too
 * small (2026-12-08). */
export const INSET = { xs: 14, sm: 14, md: 18, lg: 22 }

/** Resolve an inset glyph size. Falls back to the md step like the others. */
export function insetGlyph(size) {
  return INSET[size] ?? INSET.md
}
