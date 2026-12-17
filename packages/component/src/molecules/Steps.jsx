import { useRef } from 'react'
import ButtonBase from '../atoms/ButtonBase.jsx'

export const THIN_SCROLL = '[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--kol-ui-line)'

export function Steps({ label = 'Steps', items = [], value, onChange, className = '' }) {
  const refs = useRef([])
  const onKeyDown = (e, i) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const n = (i + step + items.length) % items.length
    onChange?.(items[n].key)
    refs.current[n]?.focus()
  }
  return (
    <nav aria-label={label} className={`overflow-y-auto bg-surface-primary px-2 pt-5 pb-4 ${THIN_SCROLL} ${className}`.trim()}>
      <p className="kol-ui-help pb-3 pl-3 text-oq-64 uppercase">{label}</p>
      <div role="tablist" aria-orientation="vertical" aria-label={label} className="flex flex-col gap-1.5">
        {items.map((s, i) => {
          const on = s.key === value
          return (
            <ButtonBase key={s.key} ref={(el) => { refs.current[i] = el }} role="tab" aria-selected={on} tabIndex={on ? 0 : -1} hover={!on}
              data-section={s.key} onClick={() => onChange?.(s.key)} onKeyDown={(e) => onKeyDown(e, i)}
              className={`kol-window-step${on ? ' is-active' : ''} relative flex flex-col items-start gap-1 rounded-[var(--kol-radius-4)] px-3 py-2 text-left`}>
              {on && <span aria-hidden="true" className="kol-window-step-bar absolute top-1/2 left-0 h-[18px] w-0.5 -translate-y-1/2 rounded-full" />}
              <span className="kol-window-step-label">{s.label}</span>
              {s.note != null && <span className="kol-window-step-note">{s.note}</span>}
            </ButtonBase>
          )
        })}
      </div>
    </nav>
  )
}
