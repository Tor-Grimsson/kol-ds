import { useId, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'

export function CollapsibleBody({ open, id, children }) {
  return (
    <div id={id} className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-(--kol-ease-house) motion-reduce:transition-none ${open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}

/**
 * Collapsible — A heading that opens and closes what is under it.
 *
 * @param {ReactNode} label                the heading
 * @param {ReactNode} [note]               a short note at the heading's right
 * @param {ReactNode} [summary]            what stays in view while it is closed
 * @param {boolean}   [defaultOpen=false]  open at first
 * @param {boolean}   [open]               open or closed, when the parent keeps the state
 * @param {Function}  [onToggle]           `(next) => void`
 * @param {ReactNode} children             what opens
 * @param {string}    [className]          extra classes
 */
export default function Collapsible({ label, note, summary, defaultOpen = false, open: held, onToggle, children, className = '' }) {
  const id = useId()
  const [own, setOwn] = useState(defaultOpen)
  const open = held ?? own
  const toggle = () => { if (held === undefined) setOwn(!open); onToggle?.(!open) }
  return (
    <div className={`kol-collapsible kol-ui-body flex flex-col text-emphasis ${className}`.trim()} data-open={open || undefined}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={toggle}
        className="group flex h-8 w-full cursor-pointer items-center gap-2 rounded-[var(--kol-radius-4)] border-0 bg-transparent px-0 text-left font-[var(--kol-ui-label-weight,500)] kol-press">
        <span className={`inline-flex shrink-0 text-oq-64 transition-transform duration-300 ease-(--kol-ease-house) motion-reduce:transition-none ${open ? 'rotate-90' : ''}`} aria-hidden="true"><IconLoader name="chevron-right" size={12} /></span>
        <span className="min-w-0 flex-1 truncate">{label}</span>
        {note && <span className="shrink-0 font-normal text-meta">{note}</span>}
      </button>
      {summary && <div className="pt-1">{summary}</div>}
      <CollapsibleBody open={open} id={id}><div className="pt-2">{children}</div></CollapsibleBody>
    </div>
  )
}
