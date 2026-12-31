import { useEffect, useRef } from 'react'

const leftOf = (el) => el.scrollHeight - el.scrollTop - el.clientHeight

/** `(left) => void`, told how many px of a list are left below the view: it calls `onMore` once within `near`, and again only after the view has been further away. */
export function nearEnd(near, onMore) {
  let called = false
  return (left) => {
    if (left > near) called = false
    else if (!called) { called = true; onMore() }
  }
}

/**
 * Load more near a list's end: `onMore` is called once for each `count` when the view comes within `near` of the end.
 *
 *   const end = useRef(null)
 *   useLoadMore(end, { count: drawn, more: drawn < all.length, onMore: () => setDrawn(drawn + 60) })
 *   …the rows, then <div ref={end} />
 *
 * It reads the scroller that holds the element, or one inside it, so `ref` can be a mark after the rows or the box round them.
 *
 * @param {object}   ref
 * @param {number|string} options.count   the rows that are drawn; a new value asks again
 * @param {boolean}  options.more         there are rows left
 * @param {Function} options.onMore
 * @param {number}   [options.near=200]   px from the end
 * @param {boolean}  [options.fill=true]  also looks when the rows are drawn, for a list too short to scroll; `false` when the scroller is inside the element
 */
export default function useLoadMore(ref, { count, more, onMore, near = 200, fill = true }) {
  const call = useRef(onMore)
  useEffect(() => { call.current = onMore })
  useEffect(() => {
    if (!more) return undefined
    const look = nearEnd(near, () => call.current?.())
    if (fill && ref.current) {
      let box = ref.current
      while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement
      look(leftOf(box ?? document.scrollingElement))
    }
    const onScroll = (e) => {
      const el = e.target === document ? document.scrollingElement : e.target
      const at = ref.current
      if (at && el.scrollHeight > el.clientHeight && (el.contains(at) || at.contains(el))) look(leftOf(el))
    }
    window.addEventListener('scroll', onScroll, true)
    return () => window.removeEventListener('scroll', onScroll, true)
  }, [ref, count, more, near, fill])
}
