import { IconLoader } from '@kolkrabbi/kol-icons'

const ICON_SIZES = { xs: 8, sm: 10, md: 12, lg: 14 }
const PALETTE = new Set(['blue', 'teal', 'green', 'yellow', 'red', 'orange', 'purple'])

/**
 * Tag — An interactive chip to filter or select. the INTERACTIVE chip: filterable, selectable, removable.
 *
 * The chip family (documented at source, 2026-07-30):
 *   Pill  — static label. No states, no handlers. Reach for this for decoration.
 *   Tag   — interactive/filterable. THIS component. Its `active`/`onClick`/
 *           `onRemove` states are the point — a Tag with no handler renders a
 *           <span> and is a Pill wearing the wrong name.
 *   Badge — system status or a count.
 *
 * REBUILT ON PILL'S MODEL (user ruling 2026-08-01). What it was:
 *
 *   - FOUR declared variants (default/naked/inverse/solid) and exactly ONE
 *     `:hover` rule between them, on `.tag-control`. Every other path rendered
 *     dead.
 *   - `color` was a SECOND axis that silently swapped the base class from
 *     `tag-control` to `tag tag--{color}` — so passing a color cost you the
 *     interaction state, invisibly. That is what shipped a solid blue pill you
 *     could not hover.
 *   - `variant="solid"` and a `solid` boolean did the same job.
 *   - FOUR class schemes for one component: `tag-control`, `tag`, `tag-naked`,
 *     `tag-control-inverse` — not a base plus modifiers, four unrelated bases
 *     picked by which prop you happened to pass.
 *
 * Now it is Pill's vocabulary — `primary` (filled) · `secondary` (outlined) ·
 * `inverse` — one size scale, ONE class scheme (`kol-tag--*`), and every
 * variant carries hover + active. Color is not a prop: a chip's look is its
 * variant, exactly as it is on Pill and Button. Tag color BY TAXONOMY returns
 * later as its own decision, on top of the variants rather than instead of them.
 *
 * @param {ReactNode} children   label content
 * @param {string}    text       content fallback when no children (brand SwatchControls)
 * @param {string}    variant    'primary' | 'secondary' | 'inverse' · `tertiary` = secondary's fill, no outline, mono at fg-80 (2026-08-27)
 * @param {string}    size       'xs' | 'sm' | 'md' | 'lg' — `sm` is the default and
 *                               should stay the answer; `lg` needs a reason
 * @param {boolean}   active     selected state (filter chips)
 * @param {boolean}   hash       prepend `#` (default true); false for plain labels
 * @param {string}    icon       leading icon name
 * @param {number|string} count  a count after the label (row 56): mono, one step down
 * @param {Function}  onRemove   renders the dismiss: a real button, reached by Tab (TagDismissNamedAndReachable, kol-fxr
 *                               2026-12-03; it was an unnamed `span role="button"` inside the tag's button). With `onRemove`
 *                               alone the tag is a span; with `onClick` too the label is a button and the dismiss its
 *                               sibling, never one inside the other
 * @param {string}    removeLabel the dismiss's name; default `Remove <text>`
 * @param {Function}  onClick    makes it a <button>
 */
export default function Tag({
  children,
  text,
  variant = 'primary',
  size = 'sm',
  active = false,
  hash = true,
  icon,
  count,
  onRemove,
  removeLabel,
  onClick,
  color,
  className = '',
  style,
  ...props
}) {
  /* COLOR (the showcase review W17, 2026-09-30 — user: "do we hate color? there is no tag colors, no
   * active error warning nothing"). A palette key (blue · teal · green · yellow · red · orange · purple,
   * what kol-markdown's getTagColor returns). It sets one hue the variant's fill and ink mix from, so
   * hover and active stay the variant's own; `dark` and unknown keys stay neutral. Status is Badge's
   * job (success · warning · error · info), not a Tag color. */
  const hue = PALETTE.has(color) ? `var(--kol-palette-${color})` : null
  const isInteractive = !!onClick
  /* both handlers: the tag is a span holding two sibling buttons, the label's and the dismiss */
  const split = !!(onClick && onRemove)
  const Element = isInteractive && !split ? 'button' : 'span'
  const iconSize = ICON_SIZES[size] || 12
  const content = children ?? text

  /* ONE scheme. `variant` is the only thing that picks a look — there is no
   * second axis that can swap the base out from under it. */
  const VARIANTS = {
    primary: 'kol-tag--primary',
    secondary: 'kol-tag--secondary',
    inverse: 'kol-tag--inverse',
    /* secondary's fill, no outline, the mono voice at fg-80 (TagTertiary, 2026-08-27) */
    tertiary: 'kol-tag--tertiary',
  }

  /* TYPE COMES FROM THE HELPER RAMP (user ruling 2026-08-01). The size classes
   * hardcoded font-size + font-weight and set no line-height, so a 10px chip
   * inherited the body's ~1.5 and stood 22px tall next to 14px rows. A chip is
   * SINGLE-LINE chrome — that is exactly the kol-helper-* ramp, whose defining
   * property is `line-height: 1`. The sizes match the scale 1:1 (10/12/14), so
   * this is adopting the existing system, not restating it. */
  /* the type rides `.kol-tag--{size}` in kol-theme since 0.69.0 (WorkListingRowsAndFilters) */

  const classes = [
    'kol-tag',
    VARIANTS[variant] ?? VARIANTS.primary,
    `kol-tag--${size}`,
    active ? 'is-active' : '',
    hue ? 'kol-tag--hue' : '',
    className
  ].filter(Boolean).join(' ')

  const handleRemove = (e) => {
    e.stopPropagation()
    onRemove?.(e)
  }

  const body = (
    <>
      {icon && <IconLoader name={icon} size={iconSize} />}
      <span>{hash ? '#' : ''}{content}</span>
      {count != null && <span className="kol-tag-count">{count}</span>}
    </>
  )

  return (
    <Element
      {...props}
      type={Element === 'button' ? 'button' : undefined}
      className={classes}
      style={hue ? { ...style, '--kol-tag-hue': hue } : style}
      onClick={split ? undefined : onClick}
    >
      {split
        ? <button type="button" onClick={onClick} className="inline-flex cursor-pointer items-center gap-[inherit] border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] text-inherit">{body}</button>
        : body}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel ?? `Remove ${typeof content === 'string' ? content : text ?? 'tag'}`}
          className="kol-tag-dismiss"
          onClick={handleRemove}
          /* the × balanced with the left padding (plan-2026-12-06-media-kolbox 7.5): the x glyph's path ends 5.64 short of its 24
           * box and its line is a fixed 1.5 on screen (non-scaling), so the button pulls in by the blank less the line's half */
          style={{ marginRight: `${-(iconSize * 5.64 / 24 - 0.75).toFixed(2)}px` }}
        >
          <IconLoader name="x" size={iconSize} />
        </button>
      )}
    </Element>
  )
}
