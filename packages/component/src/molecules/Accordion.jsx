/**
 * Accordion — A stack of headings that each open to show their content. One panel is open at a time: opening a
 * panel closes the one that was open, and a click on the open one closes it. One size: the
 * `kol-ui-body` text style, the heading in it at the label weight. The content slides to its own height and fades, the chevron turns; nothing
 * moves under reduced motion.
 *
 * @param {ReactNode} children     the `AccordionPanel`s
 * @param {string}    [className]  extra classes
 */
import { createContext, useContext, useId, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'

const OpenPanel = (globalThis[Symbol.for('@kolkrabbi/kol-component/OpenPanel')] ??= createContext(null))

export function Accordion({ children, className = '' }) {
  const state = useState()
  return <OpenPanel.Provider value={state}><div className={`kol-accordion mt-2 mb-6 ${className}`.trim()}>{children}</div></OpenPanel.Provider>
}

/**
 * @param {ReactNode} title                the heading
 * @param {ReactNode} [meta]               a short note at the heading's right
 * @param {boolean}   [defaultOpen=false]  the panel that is open at first
 * @param {boolean}   [open]               open or closed, when the parent keeps the state
 * @param {Function}  [onToggle]           `(next) => void`, called on a click when `open` is set
 * @param {ReactNode} children             the content
 */
export function AccordionPanel({
  title,
  meta,
  defaultOpen = false,
  open: controlledOpen,
  onToggle,
  children,
}) {
  const id = useId()
  const own = useState()
  const [openId, setOpenId] = useContext(OpenPanel) ?? own
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : openId === undefined ? defaultOpen : openId === id
  const toggle = () => {
    if (isControlled) onToggle?.(!open)
    else setOpenId(open ? null : id)
  }
  return (
    <div className={`kol-accordion-panel border-b border-ui-line last:border-b-0 kol-ui-body text-emphasis${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="kol-accordion-trigger group flex w-full cursor-pointer items-center gap-3 border-0 bg-transparent px-0 py-[11px] text-left font-[var(--kol-ui-label-weight,500)]"
        onClick={toggle}
        aria-expanded={open}
      >
        <span className="kol-accordion-title min-w-0 flex-1 underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 ease-(--kol-ease-house) group-hover:decoration-current motion-reduce:transition-none">{title}</span>
        {meta && <span className="kol-accordion-meta font-normal text-meta">{meta}</span>}
        <span className={`kol-accordion-chevron inline-flex shrink-0 text-oq-48 transition-transform duration-300 ease-(--kol-ease-house) motion-reduce:transition-none${open ? ' rotate-180' : ''}`} aria-hidden="true"><IconLoader name="chevron-down" size={12} /></span>
      </button>
      <div className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-(--kol-ease-house) motion-reduce:transition-none ${open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="kol-accordion-body pb-3">{children}</div>
        </div>
      </div>
    </div>
  )
}
