import { useCallback, useState } from 'react'
import { Input, PathNodeOverlay, ToggleGroup, pathD } from '@kolkrabbi/kol-component'

export const title = 'Many points'
export const text = 'Drag a box over points of both paths, then drag one of them, type a place or press a mirroring button. X and Y read Mixed when the points differ.'
export const height = 420

const W = 480
const H = 280
const PATHS = [
  { id: 'hill', x: 40, y: 40, w: 180, h: 100, nodes: [{ x: 0, y: 100, in: null, out: null }, { x: 90, y: 0, in: { x: 40, y: 0 }, out: { x: 120, y: 0 } }, { x: 180, y: 100, in: null, out: null }] },
  { id: 'wave', x: 250, y: 120, w: 180, h: 100, nodes: [{ x: 0, y: 50, in: null, out: { x: 30, y: 0 } }, { x: 90, y: 50, in: { x: 60, y: 100 }, out: { x: 130, y: -10 } }, { x: 180, y: 50, in: { x: 150, y: 100 }, out: null }] },
]
const MODES = [
  { value: 'none', icon: 'corner-independent', ariaLabel: 'No mirroring' },
  { value: 'angle', icon: 'bezier-node', ariaLabel: 'Mirror angle' },
  { value: 'mirror', icon: 'bezier', ariaLabel: 'Mirror angle and length' },
]
const none = () => {}

export default function Example() {
  const [paths, setPaths] = useState(PATHS)
  const [picked, setPicked] = useState(null)
  const [stage, setStage] = useState(null)
  const toVirtual = useCallback((cx, cy) => {
    const r = stage.getBoundingClientRect()
    return { vx: cx - r.left, vy: cy - r.top }
  }, [stage])
  const update = useCallback((id, patch) => setPaths((all) => all.map((p) => (p.id === id ? { ...p, ...patch } : p))), [])
  const field = (name, value, set) => (
    <Input size="xs" prefix={name} aria-label={name} className="w-24" disabled={!picked} value={value == null ? '' : String(Math.round(value * 100) / 100)}
      placeholder={picked ? 'Mixed' : undefined} onCommit={(t) => { const n = parseFloat(t); if (Number.isFinite(n)) set(n) }} />
  )
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        {field('X', picked?.x, picked?.onX)}
        {field('Y', picked?.y, picked?.onY)}
        <ToggleGroup ariaLabel="Mirroring" disabled={!picked} value={picked?.mode ?? null} onChange={(mode) => mode && picked.onMode(mode)} options={MODES} />
      </div>
      <div ref={setStage} className="relative shrink-0 overflow-hidden rounded-(--kol-radius-8) bg-ui-field" style={{ width: W, height: H }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
          {paths.map((p) => <path key={p.id} transform={`translate(${p.x} ${p.y})`} d={pathD(p.nodes, false)} fill="none" stroke="var(--kol-fg-emphasis)" strokeWidth={1.5} />)}
        </svg>
        <PathNodeOverlay layers={paths} pointMark="round" handleMark="diamond" viewW={W} viewH={H} toVirtual={toVirtual} updateLayer={update}
          beginTransaction={none} commitTransaction={none} onExit={none} onPicked={setPicked} />
      </div>
    </div>
  )
}
