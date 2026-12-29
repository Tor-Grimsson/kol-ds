import { forwardRef } from 'react'

/* taxonomy-ok: organism, the mobile screen's own top edge, drawn by its frames */

/**
 * MobileTopBlur: What scrolls up on mobile blurs and fades into the page's colour under the status bar. `PhonePage` and
 * `MobileWork` draw it, no app does. It shows while the element round it carries `data-moved`, so nothing is blurred
 * before the page is moved. It fades into the page's own colour, `--kol-mobile-ground` where that is not the surface.
 *
 * @param {boolean} [flow=false]  the first thing in a page that scrolls: it holds the top and takes no room
 */
const MobileTopBlur = forwardRef(function MobileTopBlur({ flow = false }, ref) {
  const blur = <div ref={flow ? undefined : ref} aria-hidden="true" className="kol-mobile-top-blur" data-mobile-top-blur />
  return flow ? <div ref={ref} aria-hidden="true" className="pointer-events-none sticky -top-(--kol-safe-top) flow-root z-20 -mt-(--kol-safe-top) mb-(--kol-safe-top) h-0">{blur}</div> : blur
})

export default MobileTopBlur
