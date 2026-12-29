import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import useMobile from '../hooks/useMobile.js'
import { ModalDialog } from '../molecules/Modal.jsx'
import { Steps, THIN_SCROLL } from '../molecules/Steps.jsx'
import Rail from './Rail.jsx'

export { Steps, THIN_SCROLL }

const dockAt = (rows = []) => {
  const rail = document.querySelector('[data-rail="right"]')
  if (!rail) return undefined
  const row = rows.map((r) => rail.querySelector(`[data-effect-row="${CSS.escape(r)}"]`)).find(Boolean) ?? rail.querySelector('[data-rail-section="Effects"]')
  return { right: rail.getBoundingClientRect().left - 8, y: (row ?? rail).getBoundingClientRect().top }
}

function WindowRail({ title, onClose, dataWindow, children }) {
  return (
    <Rail open side="bottom" grabber onClose={onClose} header={title} backdrop="dim" edge={false} shadow={false}
      className="[&>header]:gap-3! mobile:md:[&_[data-rail-grabber]]:invisible rounded-t-[16px]! mobile:md:left-auto! mobile:md:h-full mobile:md:w-[360px] mobile:md:rounded-none!">
      <Button variant="ghost" iconOnly="close" iconSize={20} aria-label="Close" className="absolute! top-[14px] left-1" onClick={onClose} />
      <div data-density="phone" data-window={dataWindow} className="flex flex-col gap-4 px-(--kol-phone-margin) pt-6 pb-[max(16px,var(--kol-safe-bottom))]">{children}</div>
    </Rail>
  )
}

export default function WindowFrame({ movable, title, kind, actions, footer, steps = [], step, onStep, params, aside, onClose, bodyKey, dataWindow, tool, dock, wide = false, phone, children, ...modal }) {
  const mobile = useMobile()
  const listed = steps.length > 0
  const [place] = useState(() => (dock ? dockAt(dock) : undefined))
  if (mobile && phone) return <WindowRail title={title} onClose={onClose} dataWindow={dataWindow}>{phone}</WindowRail>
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
