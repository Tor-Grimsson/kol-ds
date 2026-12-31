import { useLayoutEffect, useState } from 'react'

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

function tokenTime(name) {
  const [, n, unit] = getComputedStyle(document.documentElement).getPropertyValue(name).match(/([\d.]+)(ms|s)\b/) ?? []
  return n ? Number(n) * (unit === 's' ? 1000 : 1) : 0
}

const UNCOVER = {
  hold: '[clip-path:inset(0_100%_0_0)]',
  start: '[clip-path:inset(0_100%_0_0)]',
  run: '[clip-path:inset(0)] [transition:clip-path_var(--kol-motion-open)]',
  end: '',
}

/**
 * useChartEntry: A chart's entry, played once when `play` turns true.
 *
 * `phase` is `hold` while `hidden` holds the chart at nothing, `start` for the one paint before it moves, `run` while it
 * moves and `end` after, with nothing left on the chart. Under reduced motion it is `end` at once. `attr` goes on the
 * chart's root. A chart with no entry of its own adds `uncover` to its root's classes; one with its own reads `phase`
 * and `spread`, the open token's time. `tail` names a token whose time the run lasts past `spread`.
 */
export default function useChartEntry(play = false, hidden = false, tail) {
  const rest = hidden && !play ? 'hold' : 'end'
  const [entry, setEntry] = useState(() => ({ phase: play && !reduced() ? 'start' : rest, spread: 0 }))
  useLayoutEffect(() => {
    if (!play || reduced()) {
      setEntry({ phase: rest, spread: 0 })
      return undefined
    }
    const spread = tokenTime('--kol-motion-open')
    setEntry({ phase: 'start', spread })
    let second
    let timer
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        setEntry({ phase: 'run', spread })
        timer = setTimeout(() => setEntry({ phase: 'end', spread }), spread + (tail ? tokenTime(tail) : 0))
      })
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
      clearTimeout(timer)
    }
  }, [play, rest, tail])
  const attr = play || hidden ? { 'data-chart-entry': entry.phase } : {}
  return { ...entry, attr, uncover: UNCOVER[entry.phase] }
}
