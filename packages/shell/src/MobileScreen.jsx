import { Button } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism, the phone's whole screen, a frame with a body slot */

/**
 * MobileScreen: The phone's screen. kol-fxr's MobileScreen (plan 63, Figma 149:27241; lifted 2026-12-09,
 * plan-2026-12-08-ds-owns-the-ui 3.2): fixed over the window, the top left to the phone's status bar (its safe-area inset, at least 8), the
 * body below it holding the screen. Marked `data-mobile-screen`, so an app's desk-to-touch stretch can stand aside while
 * a phone screen is up.
 *
 * @param {boolean} [ground=false]  the darker ground (the file view, the Got it card's Recents), else the panel's
 * @param {ReactNode} children
 * @param {string}  [className]
 */
export default function MobileScreen({ ground = false, children, className = '', ...rest }) {
  return (
    <div data-mobile-screen className={`fixed inset-0 flex flex-col overflow-hidden pt-[max(8px,var(--kol-safe-top))] font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary ${ground ? 'bg-surface-primary' : 'bg-surface-secondary'} ${className}`} {...rest}>
      <div className="relative min-h-0 flex-1" data-mobile-body>{children}</div>
    </div>
  )
}

/**
 * MobileNavBar: A phone screen's bar. kol-fxr's MobileNavBar (lifted 2026-12-09): 44 high, the title (17 / 21 semibold)
 * in its middle and Done 19 from the right (a Button at lg on oq-24, 44 high, radius 16, 16 in).
 *
 * @param {ReactNode} title
 * @param {Function}  [onDone]
 * @param {ReactNode} [done='Done']
 */
export function MobileNavBar({ title, onDone, done = 'Done' }) {
  return (
    <div className="relative h-11 w-full shrink-0 font-[family-name:var(--kol-font-family-sans)]" data-density="phone" data-mobile-nav-bar>
      <p className="absolute top-[10px] left-1/2 m-0 -translate-x-1/2 text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight-strong)] whitespace-nowrap text-surface-on-primary">{title}</p>
      <Button variant="ghost" className="absolute top-0 right-(--kol-phone-margin) whitespace-nowrap" onClick={onDone}>{done}</Button>
    </div>
  )
}
