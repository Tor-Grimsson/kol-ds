import { useState } from 'react'
import { ModalDialog } from '../molecules/Modal.jsx'
import TabsRow from '../molecules/TabsRow.jsx'

export const THIN_SCROLL = '[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--kol-ui-line)'

function Steps({ steps, step, onStep, params }) {
  return (
    <nav aria-label="Steps" className={`overflow-y-auto bg-surface-primary px-2 pt-5 pb-4 ${THIN_SCROLL}`}>
      <p className="kol-ui-help pb-3 pl-3 text-oq-64 uppercase">Steps</p>
      <TabsRow orientation="vertical" value={step} onChange={onStep}
        tabs={steps.map((s) => ({ id: s.key, label: s.label, note: s.state?.(params) }))} />
    </nav>
  )
}

const dockAt = (rows = []) => {
  const rail = document.querySelector('[data-rail="right"]')
  if (!rail) return undefined
  const row = rows.map((r) => rail.querySelector(`[data-effect-row="${CSS.escape(r)}"]`)).find(Boolean) ?? rail.querySelector('[data-rail-section="Effects"]')
  return { right: rail.getBoundingClientRect().left - 8, y: (row ?? rail).getBoundingClientRect().top }
}

export default function WindowFrame({ movable, title, kind, actions, footer, steps = [], step, onStep, params, aside, onClose, bodyKey, dataWindow, tool, dock, children, ...modal }) {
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
      className="h-[var(--kol-window-frame-h)]"
      title={<span className="flex items-baseline gap-2">{title}{kind && <span className="font-normal text-oq-64">{kind}</span>}</span>}
      actions={actions}
      footer={footer}
      {...modal}
    >
      <div className={`mb-4 grid min-h-0 flex-1 border-y border-ui-line ${listed ? 'grid-cols-[calc(var(--spacing)*39)_minmax(0,1fr)_calc(var(--spacing)*68)]' : 'grid-cols-[minmax(0,1fr)_calc(var(--spacing)*68)]'}`} data-window={dataWindow} data-tool={tool}>
        {listed && <Steps steps={steps} step={step} onStep={onStep} params={params} />}
        <div className={`min-h-0 overflow-y-auto px-6 py-6 ${THIN_SCROLL}`} data-section-body={bodyKey ?? step}>{children}</div>
        <aside className={`min-h-0 overflow-y-auto border-l border-ui-line py-6 pr-6 pl-6 ${THIN_SCROLL}`}>{aside}</aside>
      </div>
    </ModalDialog>
  )
}
