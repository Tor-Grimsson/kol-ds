import Button from '../atoms/Button.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { glyphSize } from '../hooks/glyphLadders.js'

/**
 * CloseButton — the X that dismisses a thing. One component, so there is one.
 *
 * WHY IT EXISTS (user 2026-09-03: *"why are you FUCKING MAKING INDIVIDUAL
 * CHANGES this isnt difficult, this is a button component yes or no"*). It is a
 * Button, and that was the problem: "close" was never a component, it was four
 * props retyped at four call sites, so the four drifted —
 *
 *   ShellDrawer         Button variant="nav" size="md"        (+ a second,
 *                       hand-rolled <button> with an 18px icon for closeSide="start")
 *   FullscreenOverlay   Button variant="nav", Button's md default
 *   TabsRow             a hand-rolled <button> with a 12px icon and its own hover
 *   ShellLayout         Button variant="outline" quiet size="sm"
 *
 * — three sizes and two variants for one control, and `ShellLayout` was still
 * shipping the boxed outline that the 2026-09-01 one-idiom ruling retired. The
 * ruling was written down and then re-typed wrong three times, which is the
 * `HEADER_ICON` lesson again: a number is advice, a component is the only thing
 * that makes the box unwritable by hand.
 *
 * THE IDIOM, in one place: `variant="nav"` — bare glyph, no box, the wash on
 * hover — at `sm` (24), the same step as the controls a close usually sits
 * beside. `size` is here because a close in a taller chrome row legitimately
 * takes that row's step; it is the ONLY thing a call site may vary, and it must
 * be a step, never an `iconSize`. The glyph follows from the step.
 *
 * UTILITY, by the placement test (2026-08-09): an X on a canvas alone means
 * nothing — it is only ever worn BY the thing it dismisses, the same row
 * `FullscreenOverlay` is held on. It is also the only tier that works: a close
 * is needed by a utility (`FullscreenOverlay`), a molecule (`ShellDrawer`,
 * `TabsRow`) and a package shell alike, and utilities are the one folder every
 * tier may import while importing only atoms itself.
 *
 * TWO BASES, ONE IDIOM (user 2026-09-03: *"sometimes you dont want states"*).
 * `states` (default true) is a Button — hover wash, press, focus ring — which is
 * what a close in reachable chrome should be. `states={false}` is `IconFrame`,
 * which has NO interactive states by contract: for a close that is decoration
 * over something already dismissible, or one inside a surface that owns the
 * whole hit area, where a lighting-up X is noise. Same glyph, same variant, same
 * step either way — only the state machine differs, which is exactly the
 * distinction IconFrame was promoted for (2026-08-01).
 *
 * TWO SWITCHES, INDEPENDENT (user 2026-10-23: *"why dont we ship close button with and without frame, padding,
 * hover … in this case just remove the hover, nothing else, but some cases might only want the icon not the frame"*).
 * `hover={false}` keeps the box and its padding (the hit area and the alignment do not move) and drops the wash; its
 * ink steps instead, oq-80 at rest and oq-96 on hover (`.kol-ink-step`) —
 * the IconFrame base, which is what `states={false}` always was; `states` stays as its alias. `frame={false}` is the
 * glyph alone: no box, no padding, the step's solo glyph size at full ink. Both default on, so no close changes.
 *
 * @param {Function} onClick   dismiss
 * @param {boolean}  hover     the hover wash (default true); false keeps the box, drops the wash
 * @param {boolean}  frame     the box and its padding (default true); false = the glyph alone
 * @param {boolean}  states    alias of `hover` (kept — every `states={false}` call site reads the same)
 * @param {'xs'|'sm'|'md'|'lg'} size  the step (default 'sm'); match the row it sits in
 * @param {'media'} [variant] `media` (CloseButtonOverMedia, kol-fxr 2026-12-03): the close over full-screen media, a round
 *                             44 (`--kol-ctl-44`, the touch size) on the overlay scrim with the white `x` at 20 in every
 *                             theme, one step darker on hover, a white focus line; `size`, `hover`, `frame`, `states` unread
 * @param {string}   label     accessible name (default 'Close')
 * @param {string}   className extra classes — positioning, never chrome
 */
export default function CloseButton({ onClick, size = 'sm', label = 'Close', hover, frame = true, states = true, variant, className = '', ...rest }) {
  const washes = hover ?? states
  if (variant === 'media') {
    /* the scrim and white ink stay the same in every theme: it sits on a picture (FieldRow's remove badge does the same) */
    return (
      <button type="button" onClick={onClick} aria-label={label}
        className={`kol-overlay-scrim inline-flex size-[var(--kol-ctl-44)] shrink-0 cursor-pointer items-center justify-center rounded-full border-0 p-0 text-white outline-none hover:bg-[color-mix(in_srgb,var(--kol-color-ab-black)_64%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kol-color-ab-white)] ${className}`.trim()} {...rest}>
        <IconLoader name="x" size={20} />
      </button>
    )
  }
  if (!frame) {
    return (
      <button type="button" onClick={onClick} aria-label={label} className={`inline-flex shrink-0 items-center justify-center bg-transparent border-none p-0 cursor-pointer text-oq-96 ${className}`.trim()} {...rest}>
        <IconLoader name="x" size={glyphSize(size, true)} />
      </button>
    )
  }
  if (!washes) {
    /* no wash: the INK steps instead — oq-80 at rest, oq-96 on hover (`.kol-ink-step`, kol-theme) */
    return (
      <Button
        variant="nav"
        size={size}
        iconOnly="x"
        onClick={onClick}
        aria-label={label}
        className={`kol-ink-step [--kol-btn-layer-hover-bg:transparent] [--kol-btn-layer-pressed-bg:transparent] ${className}`.trim()}
        {...rest}
      />
    )
  }
  return (
    <Button
      variant="nav"
      size={size}
      iconOnly="x"
      onClick={onClick}
      aria-label={label}
      className={className}
      {...rest}
    />
  )
}
