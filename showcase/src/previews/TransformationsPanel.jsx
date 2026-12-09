import { useState } from 'react'
import { TransformationsPanel } from '@kolkrabbi/kol-component'

export const stage = 'sm'

/* The type lab's Transformations section (kol-fxr's Type screen, its right rail): the origin held here, and the last
 * press written under the panel. In the app a press moves the selected points round the origin, one undo step each.
 * The rail's 240 wide. */
export default function TransformationsPanelPreview() {
  const [view, setView] = useState({ origin: { pick: [0.5, 0.5], at: null, line: null }, placing: false })
  const [last, setLast] = useState('')
  return (
    <div className="flex w-60 flex-col gap-2">
      <TransformationsPanel origin={view.origin} placing={view.placing} onView={(patch) => setView((v) => ({ ...v, ...patch }))}
        onTransform={(kind, ...args) => setLast(`${kind}(${args.map((a) => Math.round(a * 100) / 100).join(', ')})`)}
        canAlign onAlign={(how) => setLast(`align ${how}`)} canCombine onCombine={(op) => setLast(op)} />
      <span className="px-4 font-sans text-[11px] text-(--kol-oq-48)">{last || 'Press a button'}</span>
    </div>
  )
}
