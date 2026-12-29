import { useLayoutEffect } from 'react'

const GONE = 'translateY(calc(100% + 16px))'

/**
 * useSlideOut: Plays a surface's leave after its app has stopped rendering it.
 *
 * React takes the node out at once. Before the next paint this puts the same node back where it stood, with no touch and
 * no focus, moves it down past the foot of the screen, or fades it, and takes it out. Reduced motion takes it out at once.
 *
 * @param {Object}          ref                the surface
 * @param {'slide'|'fade'}  [variant='slide']  down past the foot, or a fade in place, for a scrim
 * @param {number}          [ms=200]
 */
export default function useSlideOut(ref, variant = 'slide', ms = 200) {
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return undefined
    return () => {
      if (!node.isConnected || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const parents = []
      for (let p = node.parentElement; p; p = p.parentElement) parents.push(p)
      const { transform, opacity, height } = getComputedStyle(node)
      const scrolled = [...node.querySelectorAll('*')].filter((e) => e.scrollTop || e.scrollLeft).map((e) => [e, e.scrollTop, e.scrollLeft])
      queueMicrotask(() => {
        if (node.isConnected) return
        node.inert = true
        node.setAttribute('aria-hidden', 'true')
        node.setAttribute('data-leaving', '')
        node.style.height = height
        ;(parents.find((p) => p.isConnected) ?? document.body).append(node)
        for (const [e, top, left] of scrolled) { e.scrollTop = top; e.scrollLeft = left }
        const run = node.animate(variant === 'fade' ? [{ opacity }, { opacity: 0 }] : [{ transform }, { transform: GONE }], { duration: ms, easing: 'ease-out', fill: 'forwards' })
        run.onfinish = run.oncancel = () => node.remove()
      })
    }
  }, [ref, variant, ms])
}
