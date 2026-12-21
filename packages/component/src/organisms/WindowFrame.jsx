import { useState } from 'react'
import { ModalDialog } from '../molecules/Modal.jsx'
import { Steps, THIN_SCROLL } from '../molecules/Steps.jsx'

export { Steps, THIN_SCROLL }

const dockAt = (rows = []) => {
  const rail = document.querySelector('[data-rail="right"]')
  if (!rail) return undefined
  const row = rows.map((r) => rail.querySelector(`[data-effect-row="${CSS.escape(r)}"]`)).find(Boolean) ?? rail.querySelector('[data-rail-section="Effects"]')
  return { right: rail.getBoundingClientRect().left - 8, y: (row ?? rail).getBoundingClientRect().top }
}

export default function WindowFrame({ movable, title, kind, actions, footer, steps = [], step, onStep, params, aside, onClose, bodyKey, dataWindow, tool, dock, wide = false, children, ...modal }) {
  const listed = steps.length > 0
  const [place] = useState(() => (dock ? dockAt(dock) : undefined))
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
      <div className={`mb-4 grid min-h-0 flex-1 border-y border-ui-line ${wide
        ? (listed ? 'grid-cols-[calc(var(--spacing)*39)_calc(var(--spacing)*80)_minmax(0,1fr)]' : 'grid-cols-[calc(var(--spacing)*80)_minmax(0,1fr)]')
        : (listed ? 'grid-cols-[calc(var(--spacing)*39)_minmax(0,1fr)_calc(var(--spacing)*68)]' : 'grid-cols-[minmax(0,1fr)_calc(var(--spacing)*68)]')}`} data-window={dataWindow} data-tool={tool}>
        {listed && <Steps items={steps.map((s) => ({ key: s.key, label: s.label }))} value={step} onChange={onStep} />}
        <div className={`min-h-0 overflow-y-auto px-6 py-6 ${wide ? 'flex flex-col' : ''} ${THIN_SCROLL}`} data-section-body={bodyKey ?? step}>{children}</div>
        <aside className={`min-h-0 overflow-y-auto border-l border-ui-line py-6 pr-6 pl-6 ${wide ? 'flex flex-col' : ''} ${THIN_SCROLL}`.trim()}>{aside}</aside>
      </div>
    </ModalDialog>
  )
}
