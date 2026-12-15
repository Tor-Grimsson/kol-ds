/**
 * toneClass — the control set's TONE, six values (tone-is-the-ground-axis,
 * kol-client-olina 2026-09-03; the six-tone list is the user's).
 *
 *   primary, secondary, inverted, outline, ghost, sunken
 *
 * `grey` and `faint` are `primary`'s aliases (retired 2026-12-13, plan-2026-12-13-checks-that-see W3): on every ground
 * they drew primary, so a row of them read as a choice in source and drew as one.
 *
 * `secondary` paints the PAGE SURFACE and `inverted` the text color as fill
 * (tone-secondary-is-inverse, 2026-09-03; user: "that tone should be called
 * secondary. What is currently secondary should be called inverted") — 0.134.0
 * had lifted `secondary` from Button's variant, which was already an inverse.
 *
 * A tone is a ground-and-ink bundle — `--kol-tone-*` custom properties in
 * kol-theme (kol-components-molecules.css, TONE) that every control paints
 * from. `default` is NOT a tone: it is the absence of one — the control
 * inherits its wrapper's tone (one `kol-tone-*` class on any ancestor), else
 * its family's fallback. That is the whole mechanism of "get a set with it
 * already set": nothing is stamped, so the inheritance is not blocked.
 *
 * `inverse` is `sunken`'s alias (0.117.0's name — ControlToneSunken,
 * kol-website 2026-08-28; user ruling: the control does not invert anything,
 * it sits BELOW the plane it is on) — NOT `inverted`; one kol-website call
 * still passes it, and it drops when that moves.
 */
export const TONES = ['primary', 'secondary', 'inverted', 'outline', 'ghost', 'sunken']

const TONE_ALIAS = { inverse: 'sunken', grey: 'primary', faint: 'primary' }

export const toneClass = (tone) => {
  const t = TONE_ALIAS[tone] ?? tone
  return TONES.includes(t) ? `kol-tone-${t}` : ''
}

export const VARIANT_TONE = { primary: 'primary', secondary: 'inverted', outline: 'outline', ghost: 'ghost', grey: 'grey', control: 'ghost' }

export const TONE_VARS = [
  'bg', 'image', 'fg', 'border',
  'hover-bg', 'hover-image', 'hover-fg', 'hover-border',
  'active-bg', 'active-image',
  'pressed-bg', 'pressed-image', 'pressed-fg',
  'panel-bg', 'panel-border-w', 'panel-border',
].map((k) => `--kol-tone-${k}`)

/**
 * floatSurfaceClass — what a float is made of (W16, round 3 — 2026-10-31: *"accept the style, both glass styles"*).
 * `surface="solid|glass-dark|glass-light"` on the float components resolves here to kol-theme's classes, never inline styles:
 * `solid` (surface-secondary + the float shadow), `glass-light` (page glass: `.kol-float-glass`, which follows the page's
 * mode, light glass on a light page and dark on a dark one) and `glass-dark` (media glass: the same class plus `.dark`, dark
 * on any page, for a part over a picture or video, so what sits on it takes dark-theme ink). `medium` marks a menu or a box
 * (the deeper blur and shadow); a bar, a button or a track is small. Unknown → solid.
 */
export const FLOAT_SURFACES = ['solid', 'glass-dark', 'glass-light']
export const floatSurfaceClass = (surface = 'solid', medium = false) => {
  const s = FLOAT_SURFACES.includes(surface) ? surface : 'solid'
  return `kol-float-${s === 'solid' ? 'solid' : 'glass'}${medium ? ' kol-float-m' : ''}${s === 'glass-dark' ? ' dark' : ''}`
}
