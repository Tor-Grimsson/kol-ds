/**
 * typographyCuts — TG Rot weight / width / case data for BlockType.
 *
 * Ported from the monorepo apps/brand styleguide (`data/typography-cuts.js`,
 * 2026-07), where it carried the old display face's cuts; rebuilt on Special Gothic's
 * axes in kol-theme 0.250.0, then on TG Rot's when it became the display face
 * (2026-12-03, plan-2026-12-03-font-modes-tg-rot-default W1.2). It keeps the
 * shared, framework-agnostic helpers a specimen consumer needs: the weight
 * list, the width range, the cut list and `familyFor` (the cut key to CSS
 * `font-family` resolver whose strings name the theme's TG Rot /
 * JetBrains Mono `@font-face` declarations). Consumer-facing control UIs read
 * WEIGHTS / WIDTH / CUTS / CASES to build their controls.
 *
 * Deviations from source:
 *   • `applyCase` (JS string mutation: toUpperCase / charAt(0).toUpperCase())
 *     is NOT ported — KOL forbids JS-side casing of content. BlockType drives
 *     case through the CSS `text-transform` keyword instead (see CASES), so
 *     the sample string is never mutated. Sentence-case is dropped; author the
 *     sample string in the case it should render (KOL "default to authoring").
 *   • `familyFor`'s parameter is renamed `cut` (was `width`).
 */

/* TG Rot's weight axis, 100 to 900: its named instances' weights, named as the font names them. */
export const WEIGHTS = [
  { id: 100, label: 'Thin' },
  { id: 300, label: 'Light' },
  { id: 400, label: 'Regular' },
  { id: 500, label: 'Medium' },
  { id: 600, label: 'SemiBold' },
  { id: 700, label: 'Bold' },
  { id: 900, label: 'Black' },
]

/* TG Rot's width axis (`font-stretch`, percent), read from the file's own fvar. Its named
 * instances sit at 64 (Condensed), 82 (SemiCondensed), 100, 136 (SemiExpanded) and 172 (Expanded). */
export const WIDTH = { min: 64, max: 172, default: 100 }

/* The faces a specimen can draw: TG Rot (one variable face, every weight
 * and width) and the mono escape hatch (JetBrains Mono, kol-typography-mono.css).
 * `id` is the key passed to BlockType's `cut` prop and to `familyFor`. */
export const CUTS = [
  { id: 'base', label: 'TG Rot' },
  { id: 'mono', label: 'JetBrains Mono' },
]

/* Case control — the four CSS `text-transform` keywords TypeBlock understands.
 * `id` is the value passed straight to the `case` prop → CSS text-transform.
 * Default is `none` (render the string exactly as authored). */
export const CASES = [
  { id: 'none', label: 'As authored' },
  { id: 'uppercase', label: 'Uppercase' },
  { id: 'lowercase', label: 'Lowercase' },
  { id: 'capitalize', label: 'Capitalize' },
]

/**
 * familyFor — resolve a cut key to a CSS `font-family` string.
 * The returned name matches a theme `@font-face` family: 'JetBrains Mono'
 * (mono) or 'TG Rot' (everything else; the width is BlockType's
 * `width` prop, not a family).
 */
export const familyFor = (cut) => (cut === 'mono' ? 'JetBrains Mono' : 'TG Rot')
