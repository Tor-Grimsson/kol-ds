import useChartLabel from '../shared/useChartLabel.jsx'
import useChartEntry from '../shared/useChartEntry.js'

const ScatterPlot = ({
  data = [],
  maxX = 200,
  maxY = 3000,
  xLabels = [],
  yLabels = [],
  pointColor = 'var(--kol-palette-blue)',
  height = 320,
  play = false,
  hidden = false
}) => {
  const entry = useChartEntry(play, hidden)
  const { markProps, chartLabel } = useChartLabel()
  const formatY = (v) => v === 0 ? '0' : v >= 1000 ? `${(v / 1000).toFixed(1).replace('.0', '')}K` : v

  const minY = yLabels.length > 0 ? Math.min(...yLabels) : 0
  const rangeY = maxY - minY || 1
  const scaleY = (v) => ((v - minY) / rangeY) * 90 + 5
  const scaleX = (v) => (v / maxX) * 100

  return (
    <div className={`flex ${entry.uncover}`.trim()} {...entry.attr}>
      <div className="relative pr-2 shrink-0 w-10" style={{ height }}>
        {yLabels.map((yValue) => (
          <span
            key={yValue}
            className="absolute right-2 dash-caption text-fg-64"
            style={{ bottom: `${scaleY(yValue)}%`, transform: 'translateY(50%)' }}
          >
            {formatY(yValue)}
          </span>
        ))}
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="relative rounded" style={{ height }}>
          {yLabels.map((yValue) => (
            <div
              key={yValue}
              className="absolute left-0 right-0 border-t border-fg-08"
              style={{ bottom: `${scaleY(yValue)}%` }}
            />
          ))}

          {xLabels.map((xValue) => (
            <div
              key={xValue}
              className="absolute top-0 bottom-0 border-l border-fg-08"
              style={{ left: `${scaleX(xValue)}%` }}
            />
          ))}

          {data.map(point => (
            <span
              key={point.id}
              className="absolute block dash-scatter-point hover:brightness-120"
              style={{
                background: pointColor,
                left: `${scaleX(point.x)}%`,
                bottom: `${scaleY(point.y)}%`,
                transform: 'translate(-50%, 50%)'
              }}
              {...markProps(
                <span className="flex flex-col gap-0.5">
                  {point.id != null && <span>{point.id}</span>}
                  <span>x: {point.x}</span>
                  <span>y: {point.y}</span>
                </span>
              )}
            />
          ))}
          {chartLabel}
        </div>

        <div className="flex justify-between pt-2">
          <span className="dash-caption text-fg-64">0</span>
          {xLabels.map((xValue) => (
            <span key={xValue} className="dash-caption text-fg-64">{xValue}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ScatterPlot
