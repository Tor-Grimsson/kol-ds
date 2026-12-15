import { useCallback, useEffect, useRef, useState } from 'react'
import {
  EditorShell,
  Canvas,
  CANVAS_VIRTUAL_W,
  SelectionOverlay,
  AlignmentGrid,
  TabsRow,
  ColorInputRow,
  Button,
  LayerStack,
  InspectorRail,
  XYPad,
} from '@kolkrabbi/kol-component'

export const meta = {
  title: 'Design editor',
  description: 'A working mini design editor',
  category: 'editor',
  featured: true,
  type: 'reference',
  status: 'active',
  updated: '2026-09-03',
  tags: ['domain/editor', 'pattern/blocks'],
}
export const stage = 'full'

const VW = CANVAS_VIRTUAL_W
const VH = CANVAS_VIRTUAL_W
const MIN = 24

const INITIAL_BOXES = [
  { id: 'panel',  x: 96,  y: 150, w: 360, h: 320, color: '#4F7CFF', label: 'Panel' },
  { id: 'card',   x: 560, y: 210, w: 300, h: 220, color: '#F5C451', label: 'Card' },
  { id: 'banner', x: 300, y: 610, w: 430, h: 240, color: '#E0574F', label: 'Banner' },
]

const GRID_BACKDROP = (
  <div
    style={{
      position: 'absolute',
      left: '-200%', top: '-200%', width: '500%', height: '500%',
      backgroundColor: '#0E0E11',
      backgroundImage:
        'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px),' +
        'linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
      backgroundSize: '32px 32px',
    }}
  />
)

const TABS = [
  { id: 'design', label: 'Design' },
  { id: 'layers', label: 'Layers' },
]

export default function DesignEditorSet() {
  const [boxes, setBoxes]           = useState(INITIAL_BOXES)
  const [selectedId, setSelectedId] = useState('panel')
  const [tab, setTab]               = useState('design')
  const [drag, setDrag]             = useState(null)
  const stageRef = useRef(null)
  const idSeq    = useRef(1)

  const selectedBox = boxes.find((b) => b.id === selectedId) ?? null

  const patchBox = useCallback((id, patch) => {
    setBoxes((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)))
  }, [])

  const getScale = useCallback(() => {
    const node = stageRef.current
    if (!node) return 1
    const w = node.getBoundingClientRect().width
    return w > 0 ? w / VW : 1
  }, [])

  const onStageMouseDown = (e) => {
    if (e.button !== 0) return

    const handleEl = e.target.closest('[data-handle]')
    if (handleEl && selectedBox) {
      e.preventDefault()
      setDrag({
        mode: `resize-${handleEl.getAttribute('data-handle')}`,
        boxId: selectedBox.id,
        startX: e.clientX, startY: e.clientY,
        startBox: { ...selectedBox },
      })
      return
    }

    const boxEl = e.target.closest('[data-box-id]')
    if (boxEl) {
      const id = boxEl.getAttribute('data-box-id')
      const box = boxes.find((b) => b.id === id)
      setSelectedId(id)
      if (box) {
        e.preventDefault()
        setDrag({
          mode: 'move',
          boxId: id,
          startX: e.clientX, startY: e.clientY,
          startBox: { ...box },
        })
      }
      return
    }

    setSelectedId(null)
  }

  useEffect(() => {
    if (!drag) return
    const onMove = (e) => {
      const s = getScale()
      const dx = (e.clientX - drag.startX) / s
      const dy = (e.clientY - drag.startY) / s
      const { startBox, mode, boxId } = drag

      if (mode === 'move') {
        patchBox(boxId, { x: startBox.x + dx, y: startBox.y + dy })
        return
      }

      let { x, y, w, h } = startBox
      const dir = mode.slice('resize-'.length)
      if (dir.includes('E')) w = Math.max(MIN, startBox.w + dx)
      if (dir.includes('S')) h = Math.max(MIN, startBox.h + dy)
      if (dir.includes('W')) { const nw = Math.max(MIN, startBox.w - dx); x = startBox.x + (startBox.w - nw); w = nw }
      if (dir.includes('N')) { const nh = Math.max(MIN, startBox.h - dy); y = startBox.y + (startBox.h - nh); h = nh }
      patchBox(boxId, { x, y, w, h })
    }
    const onUp = () => setDrag(null)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
  }, [drag, getScale, patchBox])

  useEffect(() => {
    const onKey = (e) => {
      const t = e.target
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.key === 'Escape') { setSelectedId(null); return }
      if (!selectedBox) return
      if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); removeSelected(); return }
      const step = e.shiftKey ? 10 : 1
      const nudge =
        e.key === 'ArrowLeft'  ? [-step, 0] :
        e.key === 'ArrowRight' ? [step, 0]  :
        e.key === 'ArrowUp'    ? [0, -step] :
        e.key === 'ArrowDown'  ? [0, step]  : null
      if (nudge) {
        e.preventDefault()
        patchBox(selectedBox.id, { x: selectedBox.x + nudge[0], y: selectedBox.y + nudge[1] })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const addBox = () => {
    const id = `box-${idSeq.current++}`
    setBoxes((prev) => [...prev, { id, x: 380, y: 400, w: 300, h: 240, color: '#7AA5A0', label: 'Shape' }])
    setSelectedId(id)
  }

  const duplicateSelected = () => {
    if (!selectedBox) return
    const id = `box-${idSeq.current++}`
    setBoxes((prev) => [...prev, { ...selectedBox, id, x: selectedBox.x + 40, y: selectedBox.y + 40 }])
    setSelectedId(id)
  }

  const removeSelected = () => {
    if (!selectedId) return
    setBoxes((prev) => prev.filter((b) => b.id !== selectedId))
    setSelectedId(null)
  }

  const alignSelected = (axis, mode) => {
    if (!selectedBox) return
    if (axis === 'h') {
      const x = mode === 'start' ? 0 : mode === 'center' ? (VW - selectedBox.w) / 2 : VW - selectedBox.w
      patchBox(selectedBox.id, { x })
    } else {
      const y = mode === 'start' ? 0 : mode === 'center' ? (VH - selectedBox.h) / 2 : VH - selectedBox.h
      patchBox(selectedBox.id, { y })
    }
  }

  const topbar = (
    <div className="flex items-center justify-between px-4 h-12">
      <span className="kol-helper-12 text-emphasis">Untitled composition</span>
      <span className="kol-mono-12 text-meta">
        {boxes.length} {boxes.length === 1 ? 'layer' : 'layers'}
        {selectedBox ? ` · ${selectedBox.label} selected` : ''}
      </span>
    </div>
  )

  const canvasHeader = (
    <div className="flex items-center justify-between px-4 h-9">
      <span className="kol-mono-12 text-meta">1:1 · 1080 × 1080</span>
      <span className="kol-mono-12 text-meta">Space + drag to pan</span>
    </div>
  )

  const toolRail = (
    <div className="flex flex-col items-center gap-1 p-2">
      <Button quiet iconOnly="pointer" iconSize={18} selected aria-label="Select" title="Select" style={{ width: 40, height: 40 }} />
      <div className="my-1 h-px w-6 bg-fg-08" />
      <Button quiet iconOnly="plus"  iconSize={18} onClick={addBox}            aria-label="Add box"    title="Add box"          style={{ width: 40, height: 40 }} />
      <Button quiet iconOnly="copy"  iconSize={18} onClick={duplicateSelected} aria-label="Duplicate"  title="Duplicate"        style={{ width: 40, height: 40 }} disabled={!selectedBox} />
      <Button quiet iconOnly="trash" iconSize={18} onClick={removeSelected}    aria-label="Delete"     title="Delete"           style={{ width: 40, height: 40 }} disabled={!selectedBox} />
    </div>
  )

  const rightHeader = (
    <TabsRow tabs={TABS} value={tab} onChange={setTab} />
  )

  const designBody = (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-2">
        <p className="kol-helper-10 text-meta">Fill</p>
        <ColorInputRow value={selectedBox.color} onChange={(hex) => patchBox(selectedBox.id, { color: hex })} />
      </div>

      <div className="flex flex-col gap-2">
        <p className="kol-helper-10 text-meta">Align to artboard</p>
        <AlignmentGrid onAlign={alignSelected} />
      </div>

      <div className="flex flex-col gap-2">
        <p className="kol-helper-10 text-meta">Position</p>
        <XYPad
          xValue={selectedBox?.x ?? 0}
          yValue={selectedBox?.y ?? 0}
          xMin={0} xMax={CANVAS_VIRTUAL_W - (selectedBox?.w ?? 0)}
          yMin={0} yMax={CANVAS_VIRTUAL_W - (selectedBox?.h ?? 0)}
          xLabel="X" yLabel="Y"
          onChange={(x, y) => selectedBox && patchBox(selectedBox.id, { x: Math.round(x), y: Math.round(y) })}
        />
      </div>

      <div className="flex flex-col gap-1 pt-1">
        <p className="kol-helper-10 text-meta">Dimensions</p>
        <p className="kol-mono-12 text-body">{Math.round(selectedBox?.w ?? 0)} × {Math.round(selectedBox?.h ?? 0)}</p>
        <p className="kol-mono-12 text-meta">X {Math.round(selectedBox?.x ?? 0)} · Y {Math.round(selectedBox?.y ?? 0)}</p>
      </div>
    </div>
  )

  const inspector = tab === 'design' ? (
    <InspectorRail
      selectedIds={selectedId ? [selectedId] : []}
      renderers={{
        single: () => designBody,
      }}
      className="[&:empty]:hidden"
    />
  ) : (
    <LayerStack
      layers={boxes.map((b) => ({ ...b, type: 'shape', visible: b.visible !== false }))}
      selectedIds={selectedId ? [selectedId] : []}
      labelFor={(l) => l.name ?? l.label}
      onSelect={setSelectedId}
      onSelectCanvas={() => setSelectedId(null)}
      onToggleVisible={(id) => setBoxes((bs) => bs.map((b) => (b.id === id ? { ...b, visible: b.visible === false } : b)))}
      onRename={(id, name) => setBoxes((bs) => bs.map((b) => (b.id === id ? { ...b, name } : b)))}
      onReorder={(id, _parentId, index) => setBoxes((bs) => {
        const from = bs.findIndex((b) => b.id === id)
        if (from < 0) return bs
        const rest = bs.filter((b) => b.id !== id)
        rest.splice(index, 0, bs[from])
        return rest
      })}
    />
  )

  return (
    <EditorShell
      height="min(88vh, 920px)"
      canvasBg="#0E0E11"
      railWidth={260}
      topbar={topbar}
      left={toolRail}
      canvasHeader={canvasHeader}
      rightHeader={rightHeader}
      right={inspector}
    >
      <Canvas aspect="1:1" bgColor="#17171C" panEnabled backdrop={GRID_BACKDROP}>
        <div
          ref={stageRef}
          className="relative w-full h-full"
          onMouseDown={onStageMouseDown}
        >
          {boxes.map((b) => (
            <div
              key={b.id}
              data-box-id={b.id}
              style={{
                position: 'absolute',
                left: b.x, top: b.y, width: b.w, height: b.h,
                background: b.color,
                cursor: 'move',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--kol-font-family-mono)',
                  fontSize: 20,
                  letterSpacing: '0.04em',
                  color: 'rgba(0,0,0,0.55)',
                  pointerEvents: 'none',
                }}
              >
                {b.label}
              </span>
            </div>
          ))}
          {selectedBox && <SelectionOverlay box={selectedBox} />}
        </div>
      </Canvas>
    </EditorShell>
  )
}
