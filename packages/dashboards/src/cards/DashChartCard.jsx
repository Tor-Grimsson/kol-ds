import { Badge } from '@kolkrabbi/kol-component'
import CardHeader from './_shared/CardHeader.jsx'
import LegendRow from './_shared/LegendRow.jsx'

const ListItem = ({ item, variant, barColor }) => {
  if (variant === 'meter') {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="dash-body text-fg-80">{item.label}</span>
          <span className="dash-body text-fg-88">{item.value}</span>
        </div>
        <div className="h-2 bg-fg-08 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{ width: `${item.percent}%`, background: item.color || barColor }}
          />
        </div>
        {item.detail && (
          <span className="dash-list-item__detail dash-caption text-fg-64">{item.detail}</span>
        )}
      </div>
    )
  }

  if (variant === 'ratings') {
    return (
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {item.color && <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />}
          <span className="dash-body text-fg-80">{item.label}</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="dash-value">{item.value}</span>
          {item.detail && <span className="dash-detail text-fg-64">{item.detail}</span>}
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-between items-center">
      <span className="dash-body text-fg-80">{item.label}</span>
      <span className="dash-body text-fg-88">{item.value}</span>
      {item.detail && (
        <span className="dash-list-item__detail dash-caption text-fg-64">{item.detail}</span>
      )}
    </div>
  )
}

/**
 * DashChartCard — A dashboard card. A title, a badge, what it shows and a footer.
 *
 * @param {string}    [title]        the heading
 * @param {string}    [subtitle]     a line under the heading
 * @param {string}    [icon]         one of your icons, before the heading
 * @param {ReactNode} [badge]        a Badge at the right, or over the heading beside a metric
 * @param {string}    [metricLabel]  the word over `currentValue`, which is then the card's large number
 * @param {ReactNode} [currentValue] a number at the right
 * @param {Array}     [legends]      `{ label, detail, color }`, the key under the chart
 * @param {string}    [footer]       a line at the bottom
 * @param {ReactNode} [children]     the body: a chart, or a Table
 * @param {Array}     [items]        rows in place of `children`: `{ label, value, detail, percent, color }`
 * @param {'text'|'meter'|'ratings'} [variant='text']  the rows: words, a bar under each, or a dot and a large value
 * @param {string}    [barColor]     the bars, when a row has no `color`
 * @param {string}    [className]    extra classes
 */
const DashChartCard = ({
  title,
  subtitle,
  icon,
  badge,
  metricLabel,
  currentValue,
  legends = [],
  footer,
  children,
  items,
  variant = 'text',
  barColor = 'var(--kol-palette-yellow)',
  className = ''
}) => {
  return (
    <div className={`dash-card ${className}`.trim()}>
      {metricLabel ? (
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-2">
          {badge && <Badge className="self-start">{badge}</Badge>}
          <CardHeader icon={icon} title={title} subtitle={subtitle} />
        </div>
        {currentValue && (
          <div className="text-right">
            <span className="dash-detail text-fg-64">{metricLabel}</span>
            <p className="dash-value">{currentValue}</p>
          </div>
        )}
      </div>
      ) : (
      <div className="flex items-start justify-between gap-4">
        <CardHeader icon={icon} title={title} subtitle={subtitle} />
        {(badge || currentValue) && (
          <div className="flex flex-col items-end gap-4">
            {badge && <Badge>{badge}</Badge>}
            {currentValue && <span className="dash-detail text-fg-64">{currentValue}</span>}
          </div>
        )}
      </div>
      )}

      {items ? (
        <div className="flex flex-col gap-3">
          {items.map((item, idx) => (
            <div key={idx} className="dash-list-item">
              <ListItem item={item} variant={variant} barColor={barColor} />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative w-full flex-1 min-h-0 flex flex-col">
          {children}
        </div>
      )}

      <LegendRow legends={legends} wrap={!!metricLabel} />

      {footer && (
        <div className="dash-card__footer">
          <span className="dash-detail text-fg-64">{footer}</span>
        </div>
      )}
    </div>
  )
}

export default DashChartCard
