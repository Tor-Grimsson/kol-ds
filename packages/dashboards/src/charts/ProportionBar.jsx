import useChartEntry from '../shared/useChartEntry.js'

const LADDER = ['var(--kol-fg-96)', 'var(--kol-fg-48)', 'var(--kol-fg-16)', 'var(--kol-fg-08)']

/**
 * ProportionBar: A whole split into shares as one bar.
 *
 * Without `color` the segments step down the ink ladder, so the largest share reads first. Under `variant="labelled"`
 * the bar is as tall as a control, its parts touch, and each holds its percent and its label: the first at the left,
 * the last at the right, any between them centred. A part too narrow for its label keeps the percent.
 *
 * @param {Array}       segments       `{ value, color, label, ink }` for each; `ink` is the text on the part, under `labelled`
 * @param {'labelled'}  [variant]      the tall bar with the text inside its parts
 * @param {boolean}     [joined=false] the thin bar's parts touch and its ends are round
 * @param {string}      [label]        under `labelled`, the line over the bar
 * @param {string}      [count]        under `labelled`, the figure after `label`
 * @param {number}      [height=8]     the thin bar's height
 * @param {string}      [className]    extra classes
 * @param {boolean}     [play]         run the entry once
 * @param {boolean}     [hidden]       hold at nothing before it plays
 */
export default function ProportionBar({ segments = [], variant, label, count, height = 8, joined = false, className = '', play = false, hidden = false }) {
  const entry = useChartEntry(play, hidden)
  const total = segments.reduce((n, s) => n + (s.value ?? 0), 0) || 1
  const percent = (s) => `${Math.round(((s.value ?? 0) / total) * 100)}%`
  const spoken = segments.map((s) => `${s.label ?? ''} ${percent(s)}`).join(', ')
  if (variant === 'labelled') {
    const parts = segments.filter((s) => s.value > 0)
    return (
      <div className={`kol-dash-text flex w-full flex-col gap-1 ${entry.uncover} ${className}`.trim()} {...entry.attr}>
        {label && <p className="text-fg-64">{label} {count != null && <span className="text-fg-96">{count}</span>}</p>}
        <div className="flex h-(--kol-size-md) w-full overflow-hidden rounded-[var(--kol-radius-8)]" role="img" aria-label={spoken}>
          {parts.map((s, i) => (
            <span key={s.key ?? s.label ?? i} title={`${percent(s)} ${s.label ?? ''}`.trim()} className="block h-full min-w-[2.4em]"
              style={{ flex: `${s.value} 1 0px`, background: s.color ?? LADDER[Math.min(i, LADDER.length - 1)], color: s.ink }}>
              <span className={`flex h-full flex-wrap content-start gap-x-1 overflow-hidden whitespace-nowrap px-3 ${s === segments[0] ? '' : s === segments.at(-1) ? 'justify-end' : 'justify-center'}`}>
                <span className="flex h-(--kol-size-md) items-center">{percent(s)}</span>
                {s.label && <span className="flex h-(--kol-size-md) items-center">{s.label}</span>}
              </span>
            </span>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className={`flex w-full ${joined ? 'overflow-hidden rounded-full' : 'gap-[3px]'} ${entry.uncover} ${className}`.trim()} {...entry.attr} style={{ height }} role="img" aria-label={spoken}>
      {segments.map((s, i) => (
        <span key={s.key ?? s.label ?? i} title={s.label} className="block h-full"
          style={{ width: `${((s.value ?? 0) / total) * 100}%`, background: s.color ?? LADDER[Math.min(i, LADDER.length - 1)] }} />
      ))}
    </div>
  )
}
