import { useCallback, useRef } from 'react'

const LABELS = { 6: 'red', 7: 'yellow', 8: 'green', 9: 'blue' }
const FLAGS = { p: 'pick', u: null, x: 'reject' }

/**
 * useRatingKeys: The keys that rate a file: 0 to 5 the stars, P picks, X rejects, U takes the flag off, 6 red, 7 yellow, 8 green, 9 blue.
 *
 * Spread what it returns, `{ onKeyDown }`, on the grid or on the selected card. It listens on nothing of its own; an app
 * whose keys work from anywhere adds the same function to the window. Ignored while typing in a field, on key repeat and
 * with Command, Control or Alt held. A key whose function is not passed does nothing.
 *
 * @param {Object}   [on]
 * @param {Function} [on.onRating]      `(value) => void`, 0 to 5
 * @param {Function} [on.onFlag]        `('pick'|'reject'|null) => void`
 * @param {Function} [on.onLabel]       `('red'|'yellow'|'green'|'blue') => void`
 * @param {boolean}  [on.enabled=true]  `false` takes no key
 */
export default function useRatingKeys({ onRating, onFlag, onLabel, enabled = true } = {}) {
  const live = useRef(null)
  live.current = { onRating, onFlag, onLabel, enabled }
  const onKeyDown = useCallback((e) => {
    const on = live.current
    if (!on.enabled || e.repeat || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
    const t = e.target
    if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)) return
    const key = e.key.toLowerCase()
    const [fn, value] = /^[0-5]$/.test(key) ? [on.onRating, Number(key)] : key in LABELS ? [on.onLabel, LABELS[key]] : key in FLAGS ? [on.onFlag, FLAGS[key]] : []
    if (!fn) return
    e.preventDefault()
    fn(value)
  }, [])
  return { onKeyDown }
}
