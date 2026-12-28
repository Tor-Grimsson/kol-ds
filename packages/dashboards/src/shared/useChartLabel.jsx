import { useEffect, useState } from 'react'
import { Tooltip } from '@kolkrabbi/kol-component'

const GAP = 18
const newLabelEachMove = (label) => <>{label}</>

/**
 * useChartLabel: A chart's label at the pointer: kol-component's `Tooltip`, 18 from the pointer, open while a mark is pointed at or after a tap on it.
 *
 * `markProps(label)` goes on each mark, `chartLabel` once in the chart, outside its SVG. A press anywhere closes a tapped label.
 */
export default function useChartLabel() {
  const [at, setAt] = useState(null)
  const tapped = !!at?.tapped
  useEffect(() => {
    if (!tapped) return undefined
    const close = () => setAt(null)
    window.addEventListener('pointerdown', close, true)
    return () => window.removeEventListener('pointerdown', close, true)
  }, [tapped])

  const markProps = (label) => {
    const follow = (e) => e.pointerType !== 'touch' && setAt({ label, x: e.clientX, y: e.clientY })
    return {
      onPointerEnter: follow,
      onPointerMove: follow,
      onPointerLeave: (e) => e.pointerType !== 'touch' && setAt(null),
      onPointerUp: (e) => e.pointerType === 'touch' && setAt({ label, x: e.clientX, y: e.clientY, tapped: true }),
    }
  }
  const chartLabel = at && (
    <Tooltip asChild defaultOpen label={newLabelEachMove(at.label)} placement="top" offset={GAP} anchor={() => new DOMRect(at.x, at.y, 0, 0)}>
      <span hidden />
    </Tooltip>
  )
  return { markProps, chartLabel }
}
