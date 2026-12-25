import { useLayoutEffect, useRef, useState } from 'react'
import useChartTooltip from '../shared/useChartTooltip.js'
import DashTooltip from '../shared/DashTooltip.jsx'

/**
 * Histogram — A bar for each range. With its count on hover.
 *
 * @param {Array}  data        `[{ range, count }]`
 * @param {string} [barColor]  the bars
 * @param {string} [current]   the `range` you are in; its bar takes the ink and the others go quiet
 */
const Histogram = ({
  data = [],
  current,
  barColor = 'var(--kol-accent-primary)'
}) => {
  const maxCount = Math.max(...data.map(d => d.count), 1)
  const { activeIndex, handlers, containerHandlers, containerRef } = useChartTooltip()
  const labels = useRef(null)
  const [every, setEvery] = useState(1)
  useLayoutEffect(() => {
    const row = labels.current
    if (!row) return
    const fit = () => {
      const widest = Math.max(0, ...[...row.querySelectorAll('span')].map((s) => s.offsetWidth))
      setEvery(Math.max(1, Math.ceil((widest + 8) / (row.clientWidth / Math.max(data.length, 1)))))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(row)
    return () => ro.disconnect()
  }, [data])

  return (
    <div className="flex min-w-0 flex-1 min-h-0">
      <div className="flex flex-col justify-between pr-2 shrink-0">
        <span className="dash-caption text-fg-64 text-right">{maxCount}</span>
        <span className="dash-caption text-fg-64 text-right">{Math.round(maxCount / 2)}</span>
        <span className="dash-caption text-fg-64 text-right">0</span>
      </div>

      <div className="flex-1 flex flex-col gap-2 min-w-0" ref={containerRef} {...containerHandlers}>
        <div className="relative flex items-end gap-1 flex-1">
          {data.map((bucket, idx) => {
            const pct = Math.round((bucket.count / maxCount) * 100)
            return (
              <div
                key={idx}
                className={`flex-1 flex items-end min-w-0 h-full ${activeIndex === idx ? 'dash-chart-element--active' : ''}`}
                {...handlers(idx)}
              >
                <div
                  className="w-full rounded-t-sm"
                  style={{ height: `${pct}%`, backgroundColor: current == null ? barColor : bucket.range === current ? 'var(--kol-fg-96)' : 'var(--kol-fg-16)' }}
                />
              </div>
            )
          })}

          <DashTooltip visible={activeIndex !== null}>
            {activeIndex !== null && data[activeIndex] && (
              <span className="dash-caption">{data[activeIndex].range}: {data[activeIndex].count}</span>
            )}
          </DashTooltip>
        </div>

        <div ref={labels} className="flex items-start gap-1">
          {data.map((bucket, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center min-w-0">
              <span className={`dash-caption text-fg-64 whitespace-nowrap ${idx % every ? 'invisible' : ''}`}>{bucket.range}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Histogram
