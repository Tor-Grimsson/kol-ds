import { useState } from 'react'
import useMobile from '../hooks/useMobile.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Output from '../molecules/Output.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'
import { Steps, THIN_SCROLL } from '../molecules/Steps.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'
import PhoneWindowRail from './PhoneWindowRail.jsx'

export { Steps, THIN_SCROLL }

const dockAt = (rows = []) => {
  const rail = document.querySelector('[data-rail="right"]')
  if (!rail) return undefined
  const row = rows.map((r) => rail.querySelector(`[data-effect-row="${CSS.escape(r)}"]`)).find(Boolean) ?? rail.querySelector('[data-rail-section="Effects"]')
  return { right: rail.getBoundingClientRect().left - 8, y: (row ?? rail).getBoundingClientRect().top }
}

function WindowRail({ title, onClose, dataWindow, children }) {
  return (
    <PhoneWindowRail modal title={title} onClose={onClose}>
      <div data-window={dataWindow} className="flex flex-col gap-4">{children}</div>
    </PhoneWindowRail>
  )
}

const COLUMN = '[--kol-fg-64:var(--kol-oq-64)] [--kol-fg-96:var(--kol-surface-on-primary)] [--kol-oq-16:var(--kol-ui-field)]'

function ColumnRow({ label, value, note, action, ...data }) {
  const under = note != null || action != null
  return (
    <div {...data} className="flex min-w-0 flex-col gap-1">
      <div className="flex min-w-0 items-center justify-between gap-2">
        <span className={`kol-ui-help min-w-0 truncate ${under ? 'text-surface-on-primary' : 'text-oq-64'}`}>{label}</span>
        {under ? action : <span className="kol-ui-meta shrink-0 text-oq-64">{value}</span>}
      </div>
      {under && (
        <div className="flex justify-between gap-2">
          <span className="kol-ui-meta text-oq-64">{value}</span>
          <span className="kol-ui-help text-oq-64">{note}</span>
        </div>
      )}
    </div>
  )
}

function ColumnStrip({ label, background, left, right, onPick }) {
  const pick = (e) => { const r = e.currentTarget.getBoundingClientRect(); onPick(Math.round(((e.clientX - r.left) / r.width) * 100) / 100) }
  return (
    <div className="flex flex-col gap-2">
      <span className="kol-ui-help text-oq-64 uppercase">{label}</span>
      <div role="img" aria-label={`${label}: ${left ?? ''}`} style={{ background }} onPointerDown={onPick && pick}
        className={`h-6.5 rounded-[var(--kol-radius-4)] bg-surface-primary ${onPick ? 'cursor-crosshair' : ''}`} />
      <div className="flex justify-between gap-2">
        <span className="kol-ui-label text-surface-on-primary">{left}</span>
        <span className="kol-ui-help text-oq-64">{right}</span>
      </div>
    </div>
  )
}

function OutputColumn({ wide, output }) {
  const { colors, rows, below, strip, sections, notes, ...picture } = output
  const lines = (notes ?? []).filter(Boolean)
  const lists = (sections ?? []).filter((s) => s.rows.length)
  return (
    <div className={`flex flex-col ${wide ? 'min-h-0 flex-1' : ''} ${COLUMN}`}>
      <Output {...picture} {...(wide ? { aspect: null, inset: true, className: 'min-h-80' } : null)} />
      {colors && (
        <div role="img" aria-label="Palette" className="mt-3 flex h-6.5 shrink-0 overflow-hidden rounded-[var(--kol-radius-4)]">
          {colors.map((c, i) => <span key={i} className="flex-1" style={{ background: c }} />)}
        </div>
      )}
      {rows && <div className="flex flex-col gap-1.5 pt-3">{rows.map(({ key, ...r }) => <ColumnRow key={key} {...r} />)}</div>}
      {below}
      {(strip || lists.length > 0 || lines.length > 0) && (
        <div className="mt-5 flex flex-col gap-6 border-t border-ui-line pt-5">
          {strip && <ColumnStrip {...strip} />}
          {lines.length > 0 && (
            <div className="flex flex-col gap-2">
              {lines.map((n, i) => <p key={i} className="kol-ui-help flex items-center gap-1 text-oq-64">{n.icon && <IconLoader name={n.icon} size={12} className="shrink-0" />}{n.text ?? n}</p>)}
            </div>
          )}
          {lists.map((s) => (
            <LabeledControlSection key={s.label} variant="window" label={s.label}>
              {s.rows.map(({ key, ...r }) => <ColumnRow key={key} {...r} />)}
            </LabeledControlSection>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * WindowFrame: The one window, with content in it. A title, an optional list at the left, the content, an optional output
 * column at the right, and a foot. It does not block the page. What it holds is yours: KOL controls, or a spec that
 * `RailTweaks` draws.
 *
 * @param {ReactNode} title        the window's name
 * @param {ReactNode} [kind]       a quiet word after it
 * @param {ReactNode} [actions]    controls in the head, before the close
 * @param {ReactNode} [footer]     the buttons at the foot; unset, there is no foot
 * @param {Function}  onClose      the close, and Escape
 * @param {Object[]}  [steps]      the list: rows `{ key, label, icon }`, and groups `{ label, items }` of them
 * @param {string}    [step]       the open row's key
 * @param {Function}  [onStep]     `(key) => void`
 * @param {string}    [search]     a search field over the list, with these words in it; it filters the rows
 * @param {Function}  [onSearch]   `(text) => void`; set, the rows stay and what is found is yours to show
 * @param {Object}    [output]     the column at the right, as data: Output's props, and under the picture `colors`, a strip of them; `rows` `[{ key, label, value, note, action }]`; `below`, a node; `strip` `{ label, background, left, right, onPick }`; `notes`, lines of text or `{ icon, text }`; `sections` `[{ label, rows }]`
 * @param {ReactNode} [aside]      the column as a node, when it is not an output
 * @param {boolean}   [wide=false]  the output is the big part, the content a column of 320 beside it, the window taller
 * @param {string}    [movable]    a name; the head drags the window, and its place is kept under the name
 * @param {string[]}  [dock]       it opens beside the right rail, at the first of these effect rows
 * @param {ReactNode} [phone]      its shorter content on a phone, in a rail from the foot; unset, the window stands in one column there and scrolls as one
 * @param {string}    [bodyKey]    names the content in `data-section-body`; the step when unset
 * @param {string}    [dataWindow]  names the window in `data-window`
 * @param {ReactNode} children     the content
 */
export default function WindowFrame({ movable, title, kind, actions, footer, steps = [], step, onStep, search, onSearch, output, aside, onClose, bodyKey, dataWindow, tool, dock, wide = false, phone, children, ...modal }) {
  const mobile = useMobile()
  const listed = steps.length > 0
  const rich = Boolean(search) || steps.some((s) => s.items)
  const column = output ? <OutputColumn wide={wide} output={output} /> : aside
  const [place] = useState(() => (dock ? dockAt(dock) : undefined))
  if (mobile && phone) return <WindowRail title={title} onClose={onClose} dataWindow={dataWindow}>{phone}</WindowRail>
  const row = (s) => (s.items ? { label: s.label, items: s.items.map(row) } : { key: s.key, label: s.label, icon: s.icon })
  const columns = mobile ? 'minmax(0,1fr)' : [
    listed && `calc(var(--spacing)*${rich ? 49 : 39})`,
    column && wide && 'calc(var(--spacing)*80)',
    'minmax(0,1fr)',
    column && !wide && 'calc(var(--spacing)*68)',
  ].filter(Boolean).join(' ')
  return (
    <ModalDialog
      open
      blocking={false}
      movable={movable}
      place={place}
      onClose={onClose}
      aria-label={typeof title === 'string' ? title : undefined}
      width="var(--kol-window-frame-w)"
      className={wide ? 'h-[min(calc(var(--spacing)*190),calc(100dvh-32px))]' : 'h-[var(--kol-window-frame-h)]'}
      title={<span className="flex items-baseline gap-2">{title}{kind && <span className="font-normal text-oq-64">{kind}</span>}</span>}
      actions={actions}
      footer={footer}
      {...modal}
    >
      <div className={`grid min-h-0 flex-1 border-ui-line ${footer ? 'mb-4 border-y' : 'rounded-b-[inherit] border-t'} ${mobile ? 'auto-rows-max overflow-y-auto' : footer ? '' : 'overflow-hidden'}`} style={{ gridTemplateColumns: columns }} data-window={dataWindow} data-tool={tool}>
        {listed && <Steps items={steps.map(row)} value={step} onChange={onStep} search={search} onSearch={onSearch} />}
        <div className={`min-h-0 overflow-y-auto px-6 py-6 ${wide ? 'flex flex-col' : ''} ${THIN_SCROLL}`} data-section-body={bodyKey ?? step}>{children}</div>
        {column && <aside className={`min-h-0 overflow-y-auto ${mobile ? 'border-t' : 'border-l'} border-ui-line py-6 pr-6 pl-6 ${wide ? 'flex flex-col' : ''} ${THIN_SCROLL}`.trim()}>{column}</aside>}
      </div>
    </ModalDialog>
  )
}
