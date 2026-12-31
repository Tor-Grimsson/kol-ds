import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Input from '../atoms/Input.jsx'

export const THIN_SCROLL = '[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--kol-ui-line)'

/**
 * Steps: The list at a window's left. Rows in one run, or in named groups with a line between them, under a search field.
 *
 * @param {string}   [label='Steps']  the list's name, drawn over it when it has no groups and no search
 * @param {Object[]} items            rows `{ key, label, note, icon }`, and groups `{ label, items }` of them
 * @param {string}   value            the open row's key
 * @param {Function} onChange         `(key) => void`
 * @param {string}   [search]         a search field at the top, with these words in it; it filters the rows
 * @param {Function} [onSearch]       `(text) => void`; set, the rows stay and what is found is yours to show
 * @param {string}   [className]      extra classes
 */
const groupsOf = (items) => items.reduce((out, s) => {
  if (s.items) return [...out, { label: s.label, items: s.items }]
  const last = out[out.length - 1]
  if (last?.loose) { last.items.push(s); return out }
  return [...out, { loose: true, items: [s] }]
}, [])

export function Steps({ label = 'Steps', items = [], value, onChange, search, onSearch, className = '' }) {
  const refs = useRef({})
  const [text, setText] = useState('')
  const wanted = onSearch ? '' : text.trim().toLowerCase()
  const groups = groupsOf(items).map((g) => ({ ...g, items: g.items.filter((s) => !wanted || s.label.toLowerCase().includes(wanted)) })).filter((g) => g.items.length)
  const rows = groups.flatMap((g) => g.items)
  const grouped = items.some((s) => s.items)
  const stop = rows.some((s) => s.key === value) ? value : rows[0]?.key
  const type = (v) => { setText(v); onSearch?.(v) }
  const onKeyDown = (e, key) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = rows[(rows.findIndex((s) => s.key === key) + step + rows.length) % rows.length]
    onChange?.(next.key)
    refs.current[next.key]?.focus()
  }
  return (
    <nav aria-label={label} className={`overflow-y-auto bg-surface-primary px-2 pb-4 ${search ? 'pt-2' : grouped ? 'pt-3' : 'pt-5'} ${THIN_SCROLL} ${className}`.trim()}>
      {search && (
        <div className="-mx-2 mb-3 border-b border-ui-line px-2 pb-2">
          <Input type="search" size="xs" text aria-label={search} placeholder={search} value={text} onChange={(e) => type(e.target.value)} onClear={() => type('')} className="w-full" />
        </div>
      )}
      {!search && !grouped && <p className="kol-ui-help pb-3 pl-3 text-oq-64 uppercase">{label}</p>}
      <div role="tablist" aria-orientation="vertical" aria-label={label} className="flex flex-col gap-3">
        {groups.map((g, n) => (
          <div key={g.label ?? n} role="presentation" className={`flex flex-col gap-1.5 ${n ? '-mx-2 border-t border-ui-line px-2 pt-3' : ''}`}>
            {g.label && <p className="kol-ui-help py-1 pl-3 text-oq-64">{g.label}</p>}
            {g.items.map((s) => {
              const on = s.key === value
              return (
                <ButtonBase key={s.key} ref={(el) => { refs.current[s.key] = el }} role="tab" aria-selected={on} tabIndex={s.key === stop ? 0 : -1} hover={!on}
                  data-section={s.key} onClick={() => onChange?.(s.key)} onKeyDown={(e) => onKeyDown(e, s.key)}
                  className={`kol-window-step${on ? ' is-active' : ''} relative flex ${s.icon ? 'items-center gap-2' : 'flex-col items-start gap-1'} rounded-[var(--kol-radius-4)] px-3 py-2 text-left`}>
                  {on && <span aria-hidden="true" className="kol-window-step-bar absolute top-1/2 left-0 h-[18px] w-0.5 -translate-y-1/2 rounded-full" />}
                  {s.icon && <IconLoader name={s.icon} size={16} className="shrink-0" />}
                  <span className="kol-window-step-label">{s.label}</span>
                  {s.note != null && <span className="kol-window-step-note">{s.note}</span>}
                </ButtonBase>
              )
            })}
          </div>
        ))}
      </div>
    </nav>
  )
}
