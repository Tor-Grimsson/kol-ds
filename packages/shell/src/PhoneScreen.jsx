import { useRef, useState } from 'react'
import { Button, Menu } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import PhoneRail from './PhoneRail.jsx'

/* taxonomy-ok: organism, a phone's framed screen and the bars, cards, tables and rows that stand in it */

const SANS = 'font-[family-name:var(--kol-font-family-sans)]'
const LINE_1 = 'text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh)'
const LINE_2 = 'text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh)'
const LABEL = 'text-(length:--kol-phone-label) leading-(--kol-phone-label-lh)'
const W1 = '[font-weight:var(--kol-phone-weight)]'
const W2 = '[font-weight:var(--kol-phone-weight-strong)]'
const HAIR = 'border-(--kol-ui-line)'

/**
 * PhoneTitleBar: The bar at a phone screen's head. The bar at the head of a phone's screen or window: back or close at the left, the name centred, and
 * what ends it at the right. 44 high under the status band (chess.com and ESPN both: top 47, height 44).
 *
 * @param {ReactNode} title
 * @param {'back'|'close'} [start]     the icon at the left; unset, none
 * @param {Function}  [onStart]
 * @param {string}    [startLabel]     its accessible name (Back, Close)
 * @param {ReactNode} [end]            at the right (a press, a word)
 * @param {Array}     [more]           groups of `{ label, icon?, run, disabled?, danger? }`: a More press at the right opens them as a menu
 * @param {string}    [moreLabel='More']
 * @param {boolean}   [safe=true]      stand under the status band; off inside a rail
 */
export function PhoneTitleBar({ title, start, onStart, startLabel, end = null, more, moreLabel = 'More', safe = true, className = '' }) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <header data-density="phone" className={`shrink-0 ${safe ? 'pt-(--kol-safe-top)' : ''} text-surface-on-primary ${SANS} ${className}`.trim()}>
      <div className="relative flex h-11 items-center justify-between px-1" data-phone-title>
        <span className="flex w-11 shrink-0 justify-center">
          {start && (
            <button type="button" aria-label={startLabel ?? (start === 'close' ? 'Close' : 'Back')} onClick={onStart} className="flex size-11 items-center justify-center outline-none active:opacity-70">
              <IconLoader name={start === 'close' ? 'close' : 'arrow-left'} size={20} />
            </button>
          )}
        </span>
        <span className={`pointer-events-none absolute inset-x-14 truncate text-center text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) ${W2}`}>{title}</span>
        <span className="flex min-w-11 shrink-0 items-center justify-end">
          {end}
          {more && <button ref={at} type="button" aria-label={moreLabel} aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex size-11 items-center justify-center outline-none active:opacity-70"><IconLoader name="more" size={20} /></button>}
        </span>
      </div>
      {more && <Menu aria-label={moreLabel} anchor={at} open={open} onClose={() => setOpen(false)} onSelect={(row) => row.run?.()} size="lg" groups={more} />}
    </header>
  )
}

/**
 * PhoneFootBar: The presses at a phone screen's foot. The presses at the foot of a phone's working screen, in place of the places bar: an icon over its
 * name, or icons alone. It stands on the home indicator's band.
 *
 * @param {Array}   items            `[{ icon, label, onClick, disabled?, lit?, menu? }]`, four to six; with `menu` (groups of rows) the press opens them as a menu
 * @param {boolean} [labels=true]    names under the icons; off, icons alone in a taller bar
 */
export function PhoneFootBar({ items = [], labels = true, className = '' }) {
  const at = useRef(null)
  const [open, setOpen] = useState(null)
  const menu = items.find((i) => i.label === open)?.menu
  return (
    <nav data-density="phone" data-phone-foot className={`shrink-0 border-t ${HAIR} bg-surface-secondary pr-(--kol-phone-rail-w) pb-(--kol-safe-bottom) text-surface-on-primary ${SANS} ${className}`.trim()}>
      <div className={`flex items-stretch ${labels ? 'h-[47px]' : 'h-[63px]'}`}>
        {items.map((i) => (
          <button key={i.label} ref={i.label === open || (!open && i.menu) ? at : undefined} type="button" aria-label={i.label} aria-pressed={i.lit || undefined} aria-expanded={i.menu ? i.label === open : undefined}
            disabled={i.disabled} onClick={i.menu ? () => setOpen((o) => (o === i.label ? null : i.label)) : i.onClick}
            className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 outline-none active:opacity-70 disabled:opacity-40 ${i.lit ? 'text-accent-primary' : ''}`}>
            <IconLoader name={i.icon} size={24} />
            {labels && <span className={`${LABEL} ${W2} whitespace-nowrap`}>{i.label}</span>}
          </button>
        ))}
      </div>
      {menu && <Menu aria-label={open} anchor={at} open onClose={() => setOpen(null)} onSelect={(row) => { setOpen(null); row.run?.() }} size="lg" groups={menu} />}
    </nav>
  )
}

/**
 * PhoneHero: One large icon under a title bar. One large icon centred under a title bar, the screen's picture (chess.com's Play).
 *
 * @param {string} icon
 */
export function PhoneHero({ icon }) {
  return <div data-phone-hero data-type-free className="flex h-[93px] shrink-0 items-center justify-center text-surface-on-primary"><IconLoader name={icon} variant="solid" size={56} /></div>
}

/**
 * PhoneScreen: A phone's working screen as one frame. A phone's working screen as one frame: the title bar, what stands fixed under it, the body, and a
 * foot bar. The app passes parts and holds no layout of its own.
 *
 * @param {Object}    bar            PhoneTitleBar's props
 * @param {ReactNode} [under]        fixed under the bar (tabs, a moves strip, a filter row)
 * @param {Array}     [foot]         PhoneFootBar's `items`
 * @param {boolean}   [footLabels]
 * @param {boolean}   [scroll=true]  the body scrolls; off, it is as tall as what is left
 * @param {boolean}   [nav=false]    leave room at the foot for the places bar
 * @param {ReactNode} children
 */
export default function PhoneScreen({ bar, under = null, foot, footLabels = true, scroll = true, nav = false, children, className = '', ...rest }) {
  return (
    <div data-density="phone" data-phone-screen {...rest} className={`flex h-full flex-col text-surface-on-primary ${SANS} ${className}`.trim()}>
      {bar && <PhoneTitleBar {...bar} />}
      {under}
      <div className={`min-h-0 flex-1 ${scroll ? 'overflow-x-hidden overflow-y-auto overscroll-contain' : 'flex flex-col'} pr-(--kol-phone-rail-w) ${nav ? 'pb-[calc(104px+var(--kol-safe-bottom))]' : ''}`} data-phone-screen-body>{children}</div>
      {foot && <PhoneFootBar items={foot} labels={footLabels} />}
    </div>
  )
}

/**
 * PhoneTabs: Text tabs under a phone's title bar. Text tabs under a title bar: equal widths, capitals, a line under the lit one (ESPN: 37 high, line 3).
 *
 * @param {Array}    tabs      `[{ value, label }]`
 * @param {string}   value
 * @param {Function} onChange
 * @param {boolean}  [scroll=false]  tabs as wide as their words, scrolled sideways
 */
export function PhoneTabs({ tabs = [], value, onChange, scroll = false, ariaLabel = 'Sections' }) {
  return (
    <div role="tablist" aria-label={ariaLabel} data-density="phone" data-phone-tabs className={`flex h-[37px] shrink-0 border-b ${HAIR} ${scroll ? 'overflow-x-auto px-2' : ''} ${SANS}`}>
      {tabs.map((t) => {
        const on = t.value === value
        return (
          <button key={t.value} type="button" role="tab" aria-selected={on} onClick={() => onChange?.(t.value)}
            className={`${scroll ? 'shrink-0 px-3' : 'min-w-0 flex-1'} truncate border-b-[3px] ${LINE_2} ${W2} uppercase outline-none ${on ? 'border-accent-primary text-surface-on-primary' : 'border-transparent text-oq-64'}`}>
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

/**
 * PhoneCard: One section of a phone's data screen. One section of a phone's data screen: a name in capitals over a hairline, then the section. Cards stand
 * 8 apart on the screen's ground.
 *
 * @param {ReactNode} [title]
 * @param {ReactNode} [end]      at the title's right
 * @param {boolean}   [flush]    the body runs to the card's edges (a table)
 * @param {ReactNode} children
 */
export function PhoneCard({ title, end = null, flush = false, children, className = '', ...rest }) {
  return (
    <section data-phone-card {...rest} className={`mt-2 bg-surface-secondary ${className}`.trim()}>
      {title != null && (
        <div className={`mx-(--kol-phone-margin) flex h-[51px] items-center justify-between gap-3 border-b ${HAIR}`}>
          <span className={`truncate ${LINE_2} ${W2} text-surface-on-primary uppercase`}>{title}</span>
          {end && <span className="flex shrink-0 items-center gap-2">{end}</span>}
        </div>
      )}
      <div className={flush ? '' : 'px-(--kol-phone-margin) py-3'}>{children}</div>
    </section>
  )
}

/**
 * PhoneFigures: A section's headline figures in one box. A section's headline figures in one outlined box, side by side with hairlines between: the figure
 * large, its name under it (ESPN's player overview, a box of three).
 *
 * @param {Array} items  `[{ label, value, note? }]`
 */
export function PhoneFigures({ items = [] }) {
  return (
    <div data-phone-figures className={`flex rounded-(--kol-phone-ctl-radius) border ${HAIR} ${SANS}`}>
      {items.map((f) => (
        <div key={f.label} data-phone-figure className={`flex min-w-0 flex-1 flex-col items-center gap-1 border-l ${HAIR} px-2 py-3 text-center first:border-l-0`}>
          <span className={`max-w-full truncate text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) ${W2} text-surface-on-primary tabular-nums`}>{f.value}</span>
          <span className={`max-w-full truncate ${LABEL} ${W2} text-oq-64 uppercase`}>{f.label}</span>
          {f.note && <span className={`max-w-full truncate ${LABEL} ${W1} text-oq-64`}>{f.note}</span>}
        </div>
      ))}
    </div>
  )
}

/**
 * PhoneTable: A table on a phone. The first column holds its place while the others scroll sideways; numbers sit at
 * the right of fixed columns. Rows are 60 high with a picture, 46 `dense` with every other one tinted (ESPN's roster
 * and standings).
 *
 * @param {Array}    columns   `[{ key, header, width?, align?, render(row) }]`; the first is the held one
 * @param {Array}    rows
 * @param {Function} [rowKey]  `(row)`; default the index
 * @param {boolean}  [dense=false]
 * @param {Function} [onRow]   `(row)`, a row is pressed
 * @param {number}   [first=176]  the held column's width
 */
export function PhoneTable({ columns = [], rows = [], rowKey, dense = false, onRow, first = 176 }) {
  const [head, ...rest] = columns
  const words = (v) => (typeof v === 'string' ? <span className="truncate">{v}</span> : v)
  const grid = { gridTemplateColumns: `minmax(0, 1fr) ${rest.map((c) => `${c.width ?? 64}px`).join(' ')}` }
  const cell = (c) => `flex min-w-0 items-center px-2 ${c.align === 'left' ? 'justify-start' : 'justify-end tabular-nums'}`
  return (
    <div data-phone-table className={`overflow-x-auto ${SANS}`}>
      <div className="w-full" style={{ minWidth: first + 8 + rest.reduce((n, c) => n + (c.width ?? 64), 0) }}>
        <div className={`grid h-[23px] border-b pr-2 ${HAIR} ${LABEL} ${W2} text-surface-on-primary uppercase`} style={grid}>
          <span className="sticky left-0 z-1 flex items-center bg-surface-secondary pl-(--kol-phone-margin)">{head?.header}</span>
          {rest.map((c) => <span key={c.key} className={cell(c)}>{words(c.header)}</span>)}
        </div>
        {rows.map((row, i) => {
          const Tag = onRow ? 'button' : 'div'
          const tint = dense && i % 2 ? 'bg-surface-primary' : 'bg-surface-secondary'
          return (
            <Tag key={rowKey ? rowKey(row) : i} {...(onRow ? { type: 'button', onClick: () => onRow(row) } : {})} data-phone-table-row
              className={`grid w-full pr-2 text-left outline-none ${dense ? 'h-[46px]' : 'h-[60px]'} ${dense ? '' : `border-b ${HAIR}`} ${tint} ${LINE_2} ${W1} text-surface-on-primary ${onRow ? 'active:opacity-70' : ''}`} style={grid}>
              <span className={`sticky left-0 z-1 flex min-w-0 items-center pl-(--kol-phone-margin) ${tint}`}>{words(head?.render(row))}</span>
              {rest.map((c) => <span key={c.key} className={cell(c)}>{words(c.render(row))}</span>)}
            </Tag>
          )
        })}
      </div>
    </div>
  )
}

/**
 * PhoneValueRow: A name with its value on a phone. A name at the left and its value at the right, a hairline under it (ESPN's league info, 48 high).
 * With `onClick` it is a press and ends in a chevron: a choice that opens a picker.
 *
 * @param {ReactNode} label
 * @param {ReactNode} [value]
 * @param {Function}  [onClick]
 */
export function PhoneValueRow({ label, value, onClick, ...rest }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag {...(onClick ? { type: 'button', onClick } : {})} data-phone-value-row {...rest}
      className={`flex h-12 w-full items-center justify-between gap-4 border-b ${HAIR} text-left outline-none last:border-b-0 ${SANS} ${onClick ? 'active:opacity-70' : ''}`}>
      <span className={`min-w-0 truncate ${LINE_1} ${W1} text-oq-64`}>{label}</span>
      <span className={`flex shrink-0 items-center gap-1 ${LINE_1} ${W2} text-surface-on-primary`}>{value}{onClick && <IconLoader name="chevron-right" size={12} className="kol-chevron kol-rail-chevron text-oq-64" />}</span>
    </Tag>
  )
}

/**
 * PhoneChips: The filter pills of a phone's list. The filter row of a phone's list: round buttons for search and filter, then pills, one lit. It scrolls
 * sideways (ESPN's players, 32 high).
 *
 * @param {Array}    [actions]  `[{ icon, label, onClick, lit? }]`, the round buttons
 * @param {Array}    [chips]    `[{ value, label }]`
 * @param {string}   [value]    the lit chip
 * @param {Function} [onChange]
 * @param {boolean}  [flush=false]  no side inset: what holds the row has the margin
 */
export function PhoneChips({ actions = [], chips = [], value, onChange, flush = false, ariaLabel = 'Filters' }) {
  const round = 'flex h-8 shrink-0 items-center justify-center rounded-full outline-none active:opacity-70'
  return (
    <div data-density="phone" data-phone-chips role="group" aria-label={ariaLabel} className={`flex h-12 shrink-0 items-center gap-2 overflow-x-auto [scrollbar-width:none] ${flush ? '' : 'px-(--kol-phone-margin)'} ${SANS}`}>
      {actions.map((a) => (
        <button key={a.label} type="button" aria-label={a.label} aria-pressed={a.lit || undefined} onClick={a.onClick} className={`${round} w-8 ${a.lit ? 'bg-surface-on-primary text-surface-primary' : 'bg-(--kol-ui-field) text-surface-on-primary'}`}>
          <IconLoader name={a.icon} size={16} />
        </button>
      ))}
      {actions.length > 0 && chips.length > 0 && <span className={`h-6 shrink-0 border-l ${HAIR}`} />}
      {chips.map((c) => {
        const on = c.value === value
        return (
          <button key={c.value} type="button" aria-pressed={on} onClick={() => onChange?.(c.value)}
            className={`${round} border px-3 ${LINE_2} ${W2} whitespace-nowrap ${on ? 'border-surface-on-primary text-surface-on-primary' : 'border-transparent bg-(--kol-ui-field) text-oq-64'}`}>
            {c.label}
          </button>
        )
      })}
    </div>
  )
}

/**
 * PhoneStepper: One step either way on a phone. One step either way with what is shown named between (ESPN's date row).
 *
 * @param {ReactNode} label
 * @param {Function}  [onPrev]
 * @param {Function}  [onNext]
 */
export function PhoneStepper({ label, onPrev, onNext, prevLabel = 'Previous', nextLabel = 'Next' }) {
  const step = 'flex size-11 shrink-0 items-center justify-center text-accent-primary outline-none active:opacity-70 disabled:opacity-40'
  return (
    <div data-phone-stepper className={`flex h-11 items-center justify-between ${SANS}`}>
      <button type="button" aria-label={prevLabel} disabled={!onPrev} onClick={onPrev} className={step}><IconLoader name="chevron-left" size={16} /></button>
      <span className={`min-w-0 truncate ${LINE_2} ${W2} text-accent-primary`}>{label}</span>
      <button type="button" aria-label={nextLabel} disabled={!onNext} onClick={onNext} className={step}><IconLoader name="chevron-right" size={16} /></button>
    </div>
  )
}

/**
 * PhoneSection: A named run of a phone's page. A named run of a phone's page: the name with its count at the left, a press at the right, then the
 * section (chess.com's Home: "Your Games 6 … View All").
 *
 * @param {ReactNode} title
 * @param {ReactNode} [count]
 * @param {string}    [more]     the press's words
 * @param {Function}  [onMore]
 * @param {ReactNode} children
 */
export function PhoneSection({ title, count, more, onMore, children }) {
  return (
    <section data-phone-section className={`pt-4 ${SANS}`}>
      <div className="flex h-11 items-center justify-between gap-3 px-(--kol-phone-margin)">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className={`truncate text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) ${W2} text-surface-on-primary`}>{title}</span>
          {count != null && <span className={`${LINE_2} ${W1} text-oq-64`}>{count}</span>}
        </span>
        {more && <button type="button" onClick={onMore} className={`shrink-0 ${LINE_2} ${W2} text-oq-64 outline-none active:opacity-70`}>{more}</button>}
      </div>
      {children}
    </section>
  )
}

/**
 * PhoneStrip: A row scrolled sideways on a phone. A row of things scrolled sideways from the phone's margin (cards, tiles).
 *
 * @param {ReactNode} children
 */
export function PhoneStrip({ children }) {
  return <div data-phone-strip className="flex gap-3 overflow-x-auto px-(--kol-phone-margin) pb-1 [scrollbar-width:none]">{children}</div>
}

/**
 * PhoneStack: Full-width presses stacked on a phone. Full-width presses stacked 8 apart on the phone's margin (chess.com's Play); side by side on a tablet held upright.
 *
 * @param {ReactNode} children
 */
export function PhoneStack({ children, className = '' }) {
  return <div data-phone-stack className={`flex flex-col gap-2 px-(--kol-phone-margin) mobile:md:grid mobile:md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] ${className}`.trim()}>{children}</div>
}

/**
 * PhonePress: One full-width press on a phone. One full-width press of a PhoneStack: an icon and a name centred, 56 high. `tone="accent"` is the
 * screen's one filled press; `field` puts a chevron at the right (a choice that opens a window).
 *
 * @param {ReactNode} children
 * @param {string}    [icon]
 * @param {'plain'|'accent'} [tone='plain']
 * @param {boolean}   [field=false]
 * @param {Function}  [onClick]
 */
export function PhonePress({ children, icon, tone = 'plain', field = false, onClick, disabled, ...rest }) {
  return (
    <Button variant={tone === 'accent' ? 'accent' : 'primary'} onClick={onClick} disabled={disabled} iconLeft={icon} iconRight={field ? 'chevron-down' : undefined} data-phone-press {...rest}
      className={`kol-phone-press w-full ${field ? 'kol-phone-press--field' : ''}`}>
      {children}
    </Button>
  )
}

/**
 * PhoneListRow: A row of a phone's full list. A row of a phone's full-screen list: an icon and a name, 56 high (chess.com's More).
 *
 * @param {string}    icon
 * @param {ReactNode} label
 * @param {ReactNode} [value]    at the right
 * @param {boolean}   [lit=false]
 * @param {'tile'}    [variant]  the row on a fill of its own, the lit one inside the accent line; stand them in a `PhoneStack`
 * @param {Function}  onClick
 */
export function PhoneListRow({ icon, label, value, lit = false, variant, onClick, ...rest }) {
  const tile = variant === 'tile'
  const look = tile ? `rounded-(--kol-phone-ctl-radius) border-2 bg-(--kol-ui-field) text-surface-on-primary ${lit ? 'border-accent-primary' : 'border-transparent'}` : lit ? 'text-accent-primary' : 'text-surface-on-primary'
  return (
    <button type="button" onClick={onClick} aria-current={lit || undefined} data-phone-list-row {...rest}
      className={`flex h-14 w-full items-center gap-4 px-(--kol-phone-margin) text-left outline-none active:opacity-70 ${LINE_1} ${W2} ${SANS} ${look}`}>
      {icon && <IconLoader name={icon} variant={lit ? 'solid' : 'outline'} size={24} />}
      <span className="min-w-0 truncate">{label}</span>
      {value != null && <span className="ml-auto shrink-0 tabular-nums">{value}</span>}
    </button>
  )
}

/**
 * PhoneCaption: The quiet name over a group of rows. The quiet name over a group of rows in a list.
 *
 * @param {ReactNode} children
 */
export function PhoneCaption({ children }) {
  return <div data-phone-caption className={`px-(--kol-phone-margin) pt-4 pb-1 ${LINE_2} ${W2} text-oq-64 ${SANS}`}>{children}</div>
}

/**
 * PhoneWindow: A page inside a phone's window. A window's page: the title bar with its close cross at the left, kept in place, then the page on the
 * phone's margin (chess.com's Choose Time, ESPN's Achievements).
 *
 * @param {ReactNode} title
 * @param {Function}  onClose
 * @param {ReactNode} [end]     at the bar's right
 * @param {boolean}   [flush]   the page runs edge to edge (a list of rows that carry their own margin)
 * @param {ReactNode} children
 */
export function PhoneWindow({ title, onClose, end = null, flush = false, children }) {
  return (
    <div data-density="phone" data-phone-window className={`flex flex-col ${SANS}`}>
      <div className="sticky top-0 z-1 touch-none bg-surface-secondary" data-catalog-head><PhoneTitleBar safe={false} title={title} start="close" onStart={onClose} end={end} /></div>
      <div className={`flex flex-col pt-2 pb-4 ${flush ? '' : 'gap-4 px-(--kol-phone-margin)'}`}>{children}</div>
    </div>
  )
}

/**
 * PhoneWindowRail: A window that rises from the foot. A window over a phone's screen: it comes up from the foot to just under the status band, and a swipe
 * down or its cross closes it. On a tablet held upright it stands at the right side, as tall as the screen. Draw it only while it is open.
 *
 * @param {ReactNode} title
 * @param {Function}  onClose
 * @param {ReactNode} [end]          PhoneWindow's
 * @param {boolean}   [flush]        PhoneWindow's
 * @param {boolean}   [fit=false]    as tall as what is in it (a short form)
 * @param {ReactNode} children
 */
export function PhoneWindowRail({ title, onClose, end, flush, fit = false, children }) {
  return (
    <PhoneRail label={typeof title === 'string' ? title : 'Window'} rest="full" top="safe" fit={fit} bottomClear={0} onRest={(r) => r === 'min' && onClose?.()} onCloseCatalog={onClose}
      catalog={<PhoneWindow title={title} onClose={onClose} end={end} flush={flush}>{children}</PhoneWindow>} />
  )
}
