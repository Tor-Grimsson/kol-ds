import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MobileAnnouncementCard } from '@kolkrabbi/kol-component'

gsap.registerPlugin(Draggable, InertiaPlugin)

/* taxonomy-ok: organism — a whole looping row of cards */

const PHONE_H = () => Math.round(window.innerHeight * 0.72)
const widthOf = (large, desk) => (desk ? Math.round(Math.min(640, window.innerHeight * 0.62)) : large ? Math.round((PHONE_H() - 73) * 390 / 844 + 32) : 200)
export default function AppCarousel({ large = false, desk = false, items = [], api, onCentre, onOpen }) {
  const centred = useRef(onCentre); centred.current = onCentre
  const N = items.length
  const W = widthOf(large, desk)
  const H = !desk && large ? PHONE_H() : W + (desk ? 48 : 41)
  const row = useRef(null)
  useEffect(() => {
    const wrap = gsap.utils.wrap(-N / 2, N / 2)
    const STEP = desk ? Math.round(window.innerWidth * 0.23) : Math.round(widthOf(large, desk) * 0.96)
    const cards = gsap.utils.toArray(row.current.querySelectorAll('[data-app]'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let at = -1
    const layout = () => {
      const t = loop.time()
      const now = ((Math.round(t) % N) + N) % N
      if (now !== at) { at = now; centred.current?.(items[now]) }
      cards.forEach((el, i) => {
        const d = wrap(i - t)
        const a = Math.min(Math.abs(d), 2)
        const dim = 1 - 0.5 * Math.min(a, 1)
        const far = Math.abs(d) > 3.5
        el.style.visibility = far ? 'hidden' : ''
        if (far) return
        gsap.set(el, { x: d * STEP, scale: 1 - 0.2 * a, zIndex: Math.round(10 - a * 3), ...(desk ? { filter: `brightness(${dim})` } : { opacity: dim }) })
        const shade = el.firstElementChild
        if (shade?.dataset.shade != null) {
          const side = d < 0 ? 'to left' : 'to right'
          shade.style.background = `linear-gradient(${side}, rgba(0,0,0,0.62), rgba(0,0,0,0.28) 22%, rgba(0,0,0,0) 58%)`
          shade.style.opacity = String(Math.min(Math.abs(d), 1))
        }
        el.toggleAttribute('data-centre', Math.abs(d) < 0.5)
      })
    }
    const loop = gsap.timeline({ paused: true, repeat: -1, onUpdate: layout })
    loop.to({}, { duration: N, ease: 'none' })
    const playhead = (t) => { loop.totalTime(gsap.utils.wrap(0, N, t)); layout() }
    const proxy = document.createElement('div')
    const follow = () => playhead(-gsap.getProperty(proxy, 'x') / STEP)
    const snapX = (x) => Math.round(x / STEP) * STEP
    const go = (cardsAway) => {
      const x = snapX(gsap.getProperty(proxy, 'x') - cardsAway * STEP)
      gsap.to(proxy, { x, duration: reduced ? 0 : 0.4, ease: 'power3.out', onUpdate: follow, onComplete: () => drag.update() })
    }
    const act = (it) => { if (it.run) it.run(); else onOpen?.(it) }
    const [drag] = Draggable.create(proxy, {
      type: 'x',
      trigger: row.current,
      allowNativeTouchScrolling: true,
      minimumMovement: 6,
      inertia: !reduced,
      snap: { x: snapX },
      maxDuration: 0.5,
      minDuration: 0.15,
      onPress() { gsap.killTweensOf(proxy) },
      onDrag: follow,
      onThrowUpdate: follow,
      onRelease() { if (reduced) { gsap.set(proxy, { x: snapX(this.x) }); follow(); this.update() } },
      onClick(e) {
        const el = e.target.closest?.('[data-app]')
        if (!el) return
        const d = Math.round(wrap(Number(el.dataset.app) - loop.time()))
        if (d !== 0) go(d)
        else act(items[Number(el.dataset.app)])
      },
    })
    row.current.style.touchAction = 'pan-y'
    playhead(0)
    if (api) api.current = { step: (n) => go(n), open: () => act(items[((Math.round(loop.time()) % N) + N) % N]) }
    return () => { if (api) api.current = null; drag.kill(); loop.kill(); gsap.killTweensOf(proxy) }
  }, [large, desk, items]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={row} className={`relative touch-pan-y overflow-hidden ${large ? 'w-full' : 'mb-[17px]'}`} style={{ height: H }} data-app-carousel>
      {items.map((a, i) => (
        <div key={a.id ?? a.label} data-app={i} data-app-label={a.label} className="absolute top-0 left-1/2 will-change-transform" style={{ width: W, height: H, marginLeft: -W / 2 }}>
          {desk && <span data-shade="" aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[16px]" />}
          <MobileAnnouncementCard compact={!large} className={`pointer-events-none ${!desk && a.phone && large ? '[&>div:first-child]:aspect-[390/844]' : !desk && a.phone ? '[&_img]:object-contain' : ''} ${desk ? 'bg-[color-mix(in_srgb,var(--kol-surface-on-primary)_5%,var(--kol-surface-secondary))]!' : ''}`} style={{ width: W }} picture={(!desk && a.phone) || a.still}
            title={<span className={`flex min-w-0 items-center ${desk ? 'gap-3 text-[22px] leading-[28px]' : 'gap-2'}`}>{a.icon && <IconLoader name={a.icon} size={desk ? 24 : 20} />}<span className="min-w-0 truncate">{a.label}</span></span>} />
        </div>
      ))}
    </div>
  )
}
