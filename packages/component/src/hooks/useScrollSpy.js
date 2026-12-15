import { useEffect, useRef, useState } from 'react'

/**
 * Tracks which section id is currently in view. Borrowed pattern from vcap:
 * IntersectionObserver with an edge-lock so first/last sections stay active
 * when the user reaches the top/bottom of the page.
 */
export default function useScrollSpy(ids, { rootMargin = '-30% 0px -60% 0px', edgeOffset = 100, root = null } = {}) {
  const [activeId, setActiveId] = useState(null)
  const edgeLockRef = useRef(null)
  const key = ids.join(',')

  useEffect(() => {
    if (!ids.length) { setActiveId(null); return }
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return

    const scroller = typeof root === 'string' ? document.querySelector(root) : root

    const checkEdges = () => {
      const top = scroller ? scroller.scrollTop : window.scrollY
      const viewH = scroller ? scroller.clientHeight : window.innerHeight
      const fullH = scroller ? scroller.scrollHeight : document.documentElement.scrollHeight
      const atTop = top < edgeOffset
      const atBottom = top + viewH >= fullH - edgeOffset * 0.8
      if (atTop) {
        edgeLockRef.current = 'top'
        setActiveId(ids[0])
      } else if (atBottom) {
        edgeLockRef.current = 'bottom'
        setActiveId(ids[ids.length - 1])
      } else {
        edgeLockRef.current = null
      }
    }

    const live = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target)))
        if (edgeLockRef.current) return
        const hits = entries.filter((e) => e.isIntersecting)
        const visible = hits
          .filter((e) => !hits.some((o) => o !== e && e.target.contains(o.target)))
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) { setActiveId(visible[0].target.id); return }
        const left = entries.find((e) => !e.isIntersecting)
        const owner = left && [...live].find((el) => el.contains(left.target))
        if (owner) setActiveId(owner.id)
      },
      { root: scroller ?? null, rootMargin, threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))
    const target = scroller ?? window
    target.addEventListener('scroll', checkEdges, { passive: true })
    checkEdges()

    return () => {
      observer.disconnect()
      target.removeEventListener('scroll', checkEdges)
    }
  }, [key, rootMargin, edgeOffset, root])

  return activeId
}
