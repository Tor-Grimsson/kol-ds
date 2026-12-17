import { useState } from 'react'
import { TransformationsPanel } from '@kolkrabbi/kol-component'

export const height = 384

export default function TransformationsPanelBasic() {
  const [view, setView] = useState({ origin: { pick: [0.5, 0.5], at: null, line: null }, placing: false })
  const [turn, setTurn] = useState({ r: 0, sx: 1, sy: 1, k: 0 })
  const transform = (kind, a, b) => setTurn((t) => ({
    scale: { ...t, sx: t.sx * a, sy: t.sy * b },
    rotate: { ...t, r: t.r - a },
    slantX: { ...t, k: t.k + a },
    slantY: { ...t, k: t.k - a },
    flipX: { ...t, sx: -t.sx },
    flipY: { ...t, sy: -t.sy },
  }[kind] ?? t))
  const [ox, oy] = view.origin.pick
  return (
    <div className="flex items-center gap-8">
      <div className="w-60">
        <TransformationsPanel origin={view.origin} placing={view.placing} onView={(patch) => setView((v) => ({ ...v, ...patch }))}
          onTransform={transform} canAlign onAlign={() => {}} canCombine onCombine={() => {}} />
      </div>
      <div className="grid size-40 shrink-0 place-items-center rounded-(--kol-radius-8) bg-ui-field">
        <span className="kol-doc-heading block transition-transform duration-200 ease-(--kol-ease-house) motion-reduce:transition-none"
          style={{ transformOrigin: `${ox * 100}% ${oy * 100}%`, transform: `rotate(${turn.r}deg) skewX(${-turn.k}deg) scale(${Math.max(-4, Math.min(4, turn.sx))}, ${Math.max(-4, Math.min(4, turn.sy))})` }}>
          Ag
        </span>
      </div>
    </div>
  )
}
