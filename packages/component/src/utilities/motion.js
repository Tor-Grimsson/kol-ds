/**
 * motion.js — the JS side of the motion sheet (user ruling 2026-08-28:
 * "localise animation to its own css … and use it to localise all the gsap
 * framer shit we are doing").
 *
 * kol-theme's `kol-animation.css` is where the estate's CSS motion lives. This
 * is its mirror for the motion CSS cannot express — a gsap tween, a framer
 * spring — so a hand-typed `duration: 0.5, ease: "power3.out"` in some
 * component is not a second, private vocabulary. Same numbers, one import.
 *
 * NOT here: a domain's own physics — the foundry's pressure damping, the
 * marquee's px/s, a scroll-scrub timeline. Those are content, not chrome, and
 * flattening them into house constants would say they are interchangeable.
 */

export const EASE = {
  house: [0.4, 0, 0.2, 1],
  houseGsap: 'power2.inOut',
  bounce: [0.34, 1.56, 0.64, 1],
  longFade: [0.45, 0, 0.55, 1],
  outGsap: 'power3.out',
}

export const DURATION = { fast: 150, base: 200, slow: 300, spring: 500, zoom: 600 }
export const s = (ms) => ms / 1000

export const SPRING = {
  tilt: { stiffness: 350, damping: 35 },
  lazy: { stiffness: 250, damping: 25, mass: 0.6 },
}

export const GRAB = {
  near: 20,
  sleep: 40,
  stick: 90,
  range: 0.85,
  travel: { duration: 1.1, ease: EASE.outGsap },
  snap: { duration: 0.5, ease: EASE.outGsap },
  slop: 3,
}

export const GRAB_COLUMN = {
  ...GRAB,
  stick: 30,
  range: 1,
  travel: { duration: 2.8, ease: EASE.outGsap },
}

export const FLOAT_MOTION = { duration: DURATION.base, rail: DURATION.slow, hoverOpacity: 0.88, pressScale: 0.96 }

/**
 * floatMotion — the `motion` prop of the float pieces and FloatLayout, resolved once:
 *   true (default)       the tokens
 *   false                no motion — the durations go to 0ms
 *   { duration, ease }   per app: `duration` in ms (both clocks), `ease` a CSS curve or a cubic-bezier array (EASE.*)
 * Returns `{ style, ms, rail }`: `style` sets the `--kol-float-*` vars on the piece's root (or nothing), `ms` / `rail` how long
 * a card or the rail is held in the tree while it leaves.
 */
export function floatMotion(motion = true) {
  if (motion === false) return { style: { '--kol-float-duration': '0ms', '--kol-float-duration-rail': '0ms' }, ms: 0, rail: 0 }
  const o = motion && typeof motion === 'object' ? motion : {}
  const style = {}
  if (o.duration != null) style['--kol-float-duration'] = style['--kol-float-duration-rail'] = `${o.duration}ms`
  if (o.ease) style['--kol-float-ease'] = Array.isArray(o.ease) ? `cubic-bezier(${o.ease.join(', ')})` : o.ease
  return { style: Object.keys(style).length ? style : undefined, ms: o.duration ?? FLOAT_MOTION.duration, rail: o.duration ?? FLOAT_MOTION.rail }
}
