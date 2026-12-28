import { ButtonBase, Tooltip } from '@kolkrabbi/kol-component'

const COLS = {
  sm: 'grid-cols-2 sm:grid-cols-[repeat(auto-fit,minmax(min(160px,100%),1fr))]',
  lg: 'grid-cols-2 md:grid-cols-3 xl:grid-cols-6',
  xl: 'grid-cols-2 md:grid-cols-4',
}
const FRAME = {
  sm: '-ml-[17px] w-[calc(100%+17px)] [--n-size:20px] md:[--n-size:24px]',
  lg: 'border-b border-fg-08 -ml-px w-[calc(100%+1px)]',
  xl: 'gap-x-4 gap-y-6 [--n-size:32px]',
}

/**
 * StatTiles: Numbers side by side. Each with its name; with `onSelect` one of them is picked.
 *
 * @param {Array}         items              `{ key, label, value, color, delta, note, mark }` for each (`color` the dot and the picked tile's underline, `mark` your own node in the dot's place); `metric` takes `{ key, label, value, change, range, compare: { value, range }, exact }`
 * @param {'metric'}      [variant]          no colours: the picked tile is filled, the change beside its number and the period before under it
 * @param {'sm'|'lg'|'xl'} [size='sm']       the tiles' size; `xl` is a page's headline figures, 32 high with no lines between
 * @param {string}        [columns]          your own grid classes
 * @param {string}        [selected]         the key of the picked one
 * @param {Function}      [onSelect]         `(key) => void`
 * @param {string}        [className]        extra classes
 */
export default function StatTiles({ variant, ...props }) {
  return variant === 'metric' ? <MetricGrid {...props} /> : <Tiles {...props} />
}

function MetricGrid({ items = [], selected, onSelect, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`.trim()}>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 w-[calc(100%+1px)]">
        {items.map((m) => {
          const sel = m.key === selected
          const tile = (
            <ButtonBase
              hover={false}
              key={m.key}
              onClick={() => onSelect?.(m.key)}
              className={`w-full h-full text-left rounded px-3 py-3 transition-colors ${sel ? 'bg-fg-08' : 'hover:bg-fg-04'}`}
            >
              <div className={`kol-helper-12 uppercase tracking-wide ${sel ? 'text-fg-96' : 'text-fg-56'}`}>{m.label}</div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="kol-mono-20 text-fg-96">{m.value}</span>
                {m.change}
              </div>
              {m.compare && m.range && <div className="kol-helper-10 text-fg-48 mt-0.5">{m.range}</div>}
              {m.compare && (
                <>
                  <div className="kol-mono-16 text-fg-48 mt-2">{m.compare.value}</div>
                  <div className="kol-helper-10 text-fg-40 mt-0.5">{m.compare.range}</div>
                </>
              )}
            </ButtonBase>
          )
          return (
            <div key={m.key} className="px-1 border-r border-fg-08">
              {m.exact ? <Tooltip label={m.exact} placement="top" triggerClassName="block w-full h-full">{tile}</Tooltip> : tile}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Tiles({ items = [], size = 'sm', columns, selected, onSelect, className = '' }) {
  const lg = size === 'lg'
  return (
    <div className={`${size === 'xl' ? '' : lg ? 'overflow-hidden' : 'pt-4 overflow-hidden'} ${className}`.trim()}>
      <div className={`grid ${columns ?? COLS[size]} ${FRAME[size]}`} style={lg ? { borderColor: 'var(--kol-oq-08)' } : undefined}>
        {items.map((t) => <Tile key={t.key ?? t.label} t={t} lg={lg} xl={size === 'xl'} on={onSelect ? (t.key ?? t.label) === selected : false} onSelect={onSelect} />)}
      </div>
    </div>
  )
}

function Tile({ t, lg, xl, on, onSelect }) {
  const value = <span className="kol-dash-figure">{t.value}</span>
  const body = (
    <>
      <span className={`kol-dash-text kol-dash-text--caps flex items-center gap-2 whitespace-nowrap max-md:whitespace-normal${lg ? ' overflow-hidden text-ellipsis' : ''}`}
        style={lg ? undefined : { color: on ? 'var(--kol-fg-emphasis)' : 'var(--kol-ui-meta-ink, var(--kol-fg-meta))' }}>
        {t.mark ?? <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: t.color }} />}{t.label}
      </span>
      {lg || t.delta != null ? <span className="flex flex-wrap items-baseline whitespace-nowrap" style={{ gap: '4px 8px' }}>{value}{t.delta}</span> : value}
      {t.note && <span className="kol-dash-text text-[var(--kol-ui-meta-ink,var(--kol-fg-48))]">{t.note}</span>}
    </>
  )
  const lit = onSelect ? { background: on ? 'var(--kol-oq-08)' : 'transparent' } : {}
  if (lg) {
    const cls = 'text-left flex flex-col gap-2 md:gap-3 transition-colors [--n-size:20px] md:[--n-size:24px]'
    const style = {
      padding: 'var(--kol-pad-card-lg)',
      color: on ? 'var(--kol-fg-emphasis)' : 'var(--kol-ui-meta-ink, var(--kol-fg-meta))', marginBottom: -1,
      background: 'transparent', ...lit,
      boxShadow: `inset 0 -2px 0 ${on ? t.color : 'transparent'}, inset 1px 0 0 var(--kol-oq-08)`,
    }
    return onSelect
      ? <ButtonBase hover={false} onClick={() => onSelect(t.key ?? t.label)} className={cls} style={style}>{body}</ButtonBase>
      : <div className={cls} style={style}>{body}</div>
  }
  const cls = xl ? 'flex min-w-0 flex-col gap-3' : 'flex flex-col gap-2 py-2 md:gap-3 md:py-3 pl-[17px] pr-4 min-w-0 shadow-[inset_1px_0_0_var(--kol-oq-08)]'
  return onSelect
    ? <ButtonBase hover={false} onClick={() => onSelect(t.key ?? t.label)} className={`text-left ${cls}`}
        style={{ ...lit, boxShadow: `inset 0 -2px 0 ${on ? t.color : 'transparent'}${xl ? '' : ', inset 1px 0 0 var(--kol-oq-08)'}` }}>{body}</ButtonBase>
    : <div className={cls}>{body}</div>
}
