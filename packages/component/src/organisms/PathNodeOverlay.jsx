import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'
import {
  normalizePathRings, pathD, splitSegment, smoothNode, shiftNode, nearestSegment, pointInPolygon, pointOnSegment, modeOf, nodeMode, otherHandle,
} from '../hooks/pathMath.js'
import OverlayMark from '../utilities/OverlayMark.jsx'
import Button from '../atoms/Button.jsx'
import Divider from '../atoms/Divider.jsx'
import { Menu } from '../molecules/Menu.jsx'

/**
 * PathNodeOverlay: The points and handles of a path. Laid over the canvas to edit it in place.
 *
 * Drag a point or a handle; Alt and drag a point to pull handles out of it. Drag a box over points to pick them, or
 * Shift and click one to add it or take it out; a frame stands round two or more, and one drag moves them all. Double
 * click the line to add a point, double click a point to make it a corner or smooth, press Delete to take the picked
 * points away, and Escape to leave. A point's `mode` (`none`, `angle` or `mirror`, unset for `mirror`) is what dragging
 * one handle does to the other; Alt breaks it for that drag.
 * Each drag is one step to undo. With `engine`, the full vector tools: Move, Lasso, Bend, Cut, Erase, Paint and Width.
 * `engine` is one object your app builds once: the edit store (`getVectorEdit`, `setVectorEdit`, `resetVectorEdit`,
 * `useVectorEdit`, `modeOf`, `otherHandle`), the path edits (`bendSegment`, `cutPath`, `eraseSegment`), paint
 * (`shiftRegions`, `loopsOf`, `toggleRegion`) and width (`segCount`, `widthAtPlace`).
 *
 * @param {Object} layer  the path, `{ id, x, y, w, h, nodes, holes, closed }` in canvas units; `nodes` are `[{ x, y, in, out }]` from its corner
 * @param {number} viewW  the canvas's width in its units
 * @param {number} viewH  the canvas's height in its units
 * @param {Function} toVirtual  `(clientX, clientY) => { vx, vy }`, the screen to canvas units
 * @param {Function} updateLayer  `(id, patch) => void`, called on every move
 * @param {Function} beginTransaction  opens one step to undo
 * @param {Function} commitTransaction  closes it
 * @param {Function} onExit  Escape, leave editing
 * @param {Function} [addLayer]  with `engine`: `(type, fields) => id`, for the second path a cut leaves
 * @param {Function} [select]  with `engine`: `(id) => void`, to keep this path picked after a cut
 * @param {Object} [engine]  your app's vector engine; unset, the plain point editor
 * @param {Object[]} [layers]  without `engine`: many paths in place of `layer`, all edited at once, with points picked across them
 * @param {'round'|'square'|'diamond'|'auto'} [pointMark]  a point's shape; `auto`, a corner is square and a smooth point round. Unset, square, and round with `engine`
 * @param {'round'|'square'|'diamond'} [handleMark]  a handle end's shape; unset, round, and diamond with `engine`
 * @param {Function} [onPicked]  `(picked) => void`, when the picked points or their values change, for the fields beside the canvas; null with
 *                            none picked. `{ points: [{ id, index }], x, y, mode, onX, onY, onMode }`: `x` and `y` in canvas units and `mode`
 *                            are null where the points differ, and `onX(x)`, `onY(y)` and `onMode(mode)` set every picked point in one step
 * @param {Object} [drawing]  in place of `layer`: a path being drawn, `{ nodes, cursor }` in canvas units, its line out to the cursor and its
 *                            points, the first one filled. It takes no press
 * @param {boolean} [dashed]  with `drawing`: the line out to the cursor is dashed; the segments already placed stay solid
 */
const markOf = (mark, n) => (mark === 'auto' ? (n.in || n.out ? 'round' : 'square') : mark)

function PathDrawing({ drawing: { nodes = [], cursor }, viewW, viewH, pointMark = 'square', dashed = false }) {
  const zoom = useContext(CanvasZoomContext)
  if (!nodes.length) return null
  const accent = 'var(--kol-accent-primary)'
  const last = nodes[nodes.length - 1], from = last.out ?? last
  const placed = pathD(nodes, false)
  const out = cursor ? ` C ${from.x} ${from.y} ${cursor.x} ${cursor.y} ${cursor.x} ${cursor.y}` : ''
  const line = { fill: 'none', stroke: accent, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${viewW} ${viewH}`} preserveAspectRatio="none" className="pointer-events-none absolute inset-0" style={{ zIndex: 121 }} data-path-drawing>
      <path d={dashed ? placed : placed + out} {...line} />
      {dashed && out && <path d={`M ${last.x} ${last.y}${out}`} {...line} strokeDasharray="6 4" />}
      {nodes.map((n, i) => <OverlayMark key={i} shape={markOf(pointMark, n)} x={n.x} y={n.y} size={8} px={1 / zoom} picked={i === 0} />)}
    </svg>
  )
}

const NEAR = 0.005
const one = (all) => (all.every((v) => Math.abs(v - all[0]) < NEAR) ? all[0] : null)

function usePicked(onPicked, spots, change) {
  const tell = useRef(onPicked), write = useRef(change)
  tell.current = onPicked
  write.current = change
  const points = spots.map(({ id, index }) => ({ id, index }))
  const x = spots.length ? one(spots.map((s) => s.x)) : null, y = spots.length ? one(spots.map((s) => s.y)) : null
  const modes = new Set(spots.map((s) => modeOf(s.node)))
  const mode = modes.size === 1 ? [...modes][0] : null
  useEffect(() => {
    tell.current?.(points.length ? {
      points, x, y, mode,
      onX: (to) => write.current((n, at) => shiftNode(n, to - at.x - n.x, 0)),
      onY: (to) => write.current((n, at) => shiftNode(n, 0, to - at.y - n.y)),
      onMode: (to) => write.current((n) => nodeMode(n, to)),
    } : null)
  }, [JSON.stringify(points), x, y, mode]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => tell.current?.(null), [])
}

const corners = (a, b) => [a, { x: b.x, y: a.y }, b, { x: a.x, y: b.y }]
const outline = (points) => `M${points.map((p) => `${p.x} ${p.y}`).join('L')}Z`

function PickFrame({ spots }) {
  if (spots.length < 2) return null
  const xs = spots.map((s) => s.x), ys = spots.map((s) => s.y)
  return <path d={outline(corners({ x: Math.min(...xs), y: Math.min(...ys) }, { x: Math.max(...xs), y: Math.max(...ys) }))} fill="none" stroke="var(--kol-accent-primary)" strokeWidth={1} vectorEffect="non-scaling-stroke" style={{ pointerEvents: 'none' }} data-path-frame />
}

function PickArea({ points }) {
  return <path d={outline(points)} fill="color-mix(in srgb, var(--kol-accent-primary) 12%, transparent)" stroke="var(--kol-accent-primary)" strokeWidth={1} vectorEffect="non-scaling-stroke" style={{ pointerEvents: 'none' }} data-path-area />
}

export default function PathNodeOverlay(props) {
  if (props.drawing) return <PathDrawing {...props} />
  return props.engine ? <VectorEdit {...props} /> : <NodeEdit {...props} />
}

/**
 * VectorEdit: editing inside a path. Anchors and handles over the stage, the same size at any zoom, every drag one
 * undo step. What it does is by tool, picked in its strip:
 *
 *   Move    click an anchor to select it (Shift adds or removes); drag moves every selected node. Click a handle end
 *           to select it; drag adjusts it, the other side following the node's handle mode (none, angle, mirror;
 *           Alt breaks it for that drag). Delete removes the selected handle, else the selected nodes (2 are kept).
 *           Double click an anchor: corner or smooth. Double click a segment: a new node there. Click the first
 *           anchor of an open path: it closes. Alt-drag an anchor: pull handles out of it. Drag from an empty place: a
 *           box, and the nodes inside it are selected (Shift adds). A frame stands round two or more.
 *   Lasso   draw a loop; the nodes inside are selected (Shift adds).
 *   Bend    drag a segment: it curves, the grabbed point under the pointer. Click an anchor: corner or smooth. Drag
 *           from an anchor: pull handles out. Holding Cmd in Move is Bend for as long as it is held.
 *   Cut     click a segment: the path is cut there (a closed path opens; an open one becomes two paths).
 *   Erase   click a node: it goes and the path joins across it. Click a segment: it goes (a closed path opens, an
 *           open one becomes two paths). Click a handle end: that handle goes.
 *   Paint   click a closed region to fill it, again to clear it (PaintLayer).
 *   Width   drag out from the stroke to set its width there (WidthLayer).
 *   Escape or the strip's X leaves.
 *
 * Nodes are layer-local `{ x, y, in, out, mode? }`; after every change the path is re-origined so the DRAWN CURVE's
 * box starts at (0,0) and the layer's x, y, w, h match it (pathMath `pathBounds`). A live drag skips that, so the
 * origin does not jitter under the pointer.
 *
 * @param {Object} layer the path layer `{ id, x, y, w, h, nodes, holes?, closed? }`, nodes layer-local
 * @param {number} viewW the stage's virtual width (the SVG viewBox)
 * @param {number} viewH the stage's virtual height
 * @param {Function} toVirtual `(clientX, clientY) => { vx, vy }`
 * @param {Function} updateLayer `(id, patch) => void`, the live write
 * @param {Function} beginTransaction opens one undo entry
 * @param {Function} commitTransaction closes it
 * @param {Function} addLayer `(type, fields) => id`, for the second path a cut leaves
 * @param {Function} select `(id) => void`, to keep this path selected after a cut made another
 * @param {Function} onExit leave node editing
 */
const VECTOR_ANCHOR = 9
const VECTOR_KNOB = 7

function VectorEdit({
  layer, viewW, viewH, toVirtual,
  updateLayer, beginTransaction, commitTransaction, addLayer, select, onExit, engine, pointMark = 'round', handleMark = 'diamond', onPicked,
}) {
  const { getVectorEdit, setVectorEdit, resetVectorEdit, useVectorEdit, modeOf, otherHandle, bendSegment, cutPath, eraseSegment, shiftRegions } = engine
  const edit = useVectorEdit()
  const [drag, setDrag] = useState(null)
  const [cmd, setCmd] = useState(false)
  const [lasso, setLasso] = useState(null)
  const movedRef = useRef(false)
  const lassoRef = useRef([])
  const boxRef = useRef(null)
  const nudgeTimer = useRef(null)

  const zoom = useContext(CanvasZoomContext)
  const px = 1 / zoom

  const nodesRef = useRef(layer.nodes)
  const holesRef = useRef(layer.holes)
  const posRef = useRef({ x: layer.x, y: layer.y })
  nodesRef.current = layer.nodes
  holesRef.current = layer.holes
  const regionsRef = useRef(layer.regions); regionsRef.current = layer.regions
  posRef.current = { x: layer.x, y: layer.y }
  const closed = !!layer.closed
  const nodes = layer.nodes ?? []

  useEffect(() => {
    setVectorEdit({ layerId: layer.id, tool: 'move', sel: [], handle: null })
    return resetVectorEdit
  }, [layer.id])

  useEffect(() => {
    const on = (e) => setCmd(e.metaKey || e.ctrlKey)
    const off = () => setCmd(false)
    window.addEventListener('keydown', on); window.addEventListener('keyup', on); window.addEventListener('blur', off)
    return () => { window.removeEventListener('keydown', on); window.removeEventListener('keyup', on); window.removeEventListener('blur', off) }
  }, [])
  const tool = edit.tool === 'move' && cmd ? 'bend' : edit.tool
  const sel = edit.sel
  const setSel = (next, handle = null) => setVectorEdit({ sel: next, handle })

  const local = (e) => { const { vx, vy } = toVirtual(e.clientX, e.clientY); return { x: vx - posRef.current.x, y: vy - posRef.current.y } }

  const writeNodes = (nextNodes, extra = {}) => {
    const isClosed = 'closed' in extra ? extra.closed : closed
    const norm = normalizePathRings(nextNodes, holesRef.current, isClosed)
    updateLayer(layer.id, {
      nodes: norm.nodes, holes: norm.holes,
      x: posRef.current.x + norm.dx, y: posRef.current.y + norm.dy, w: norm.w, h: norm.h,
      ...(regionsRef.current?.length ? { regions: shiftRegions(regionsRef.current, -norm.dx, -norm.dy) } : {}),
      ...extra,
    })
  }
  const commitNodes = (nextNodes, extra) => { beginTransaction(); writeNodes(nextNodes, extra); commitTransaction() }

  const spots = sel.filter((i) => nodes[i]).map((index) => ({ id: layer.id, index, node: nodes[index], x: layer.x + nodes[index].x, y: layer.y + nodes[index].y }))
  usePicked(onPicked, spots, (change) => commitNodes(nodesRef.current.map((n, i) => (getVectorEdit().sel.includes(i) ? change(n, posRef.current) : n))))

  const commitPieces = (pieces) => {
    if (!pieces.length) return
    beginTransaction()
    const [first, second] = pieces
    writeNodes(first.nodes, { closed: first.closed })
    if (second) {
      const { id: _id, nodes: _n, holes: _h, x: _x, y: _y, w: _w, h: _hh, closed: _c, regions: _r, ...style } = layer
      const norm = normalizePathRings(second.nodes, null, second.closed)
      addLayer('path', { ...style, nodes: norm.nodes, closed: second.closed, x: posRef.current.x + norm.dx, y: posRef.current.y + norm.dy, w: norm.w, h: norm.h })
      select(layer.id)
    }
    commitTransaction()
    setSel([])
  }

  useEffect(() => {
    if (!drag) return undefined
    const onMove = (e) => {
      movedRef.current = true
      const p = local(e)
      const from = drag.nodes
      let next = from
      if (drag.type === 'anchors') {
        const dx = p.x - drag.at.x, dy = p.y - drag.at.y
        next = from.map((n, i) => (drag.set.has(i) ? {
          ...n, x: n.x + dx, y: n.y + dy,
          in: n.in ? { x: n.in.x + dx, y: n.in.y + dy } : null,
          out: n.out ? { x: n.out.x + dx, y: n.out.y + dy } : null,
        } : n))
      } else if (drag.type === 'pull') {
        next = from.map((n, i) => (i === drag.index ? { ...n, out: { x: p.x, y: p.y }, in: { x: 2 * n.x - p.x, y: 2 * n.y - p.y } } : n))
      } else if (drag.type === 'in' || drag.type === 'out') {
        next = from.map((n, i) => {
          if (i !== drag.index) return n
          const other = otherHandle(n, drag.type, p.x, p.y, e.altKey ? 'none' : modeOf(n))
          return drag.type === 'out' ? { ...n, out: { x: p.x, y: p.y }, in: other } : { ...n, in: { x: p.x, y: p.y }, out: other }
        })
      } else if (drag.type === 'bend') {
        const j = (drag.index + 1) % from.length
        const { a, b } = bendSegment(from[drag.index], from[j], drag.t, p.x - drag.at.x, p.y - drag.at.y)
        next = from.map((n, i) => (i === drag.index ? a : i === j ? b : n))
      }
      updateLayer(layer.id, { nodes: next })
    }
    const onUp = () => {
      if (movedRef.current) {
        writeNodes(nodesRef.current)
      } else if (drag.type === 'pull') {
        const cur = nodesRef.current, n = cur[drag.index]
        const toggled = (n.in || n.out) ? { ...n, in: null, out: null } : smoothNode(cur, drag.index, closed)
        if (toggled !== n) writeNodes(cur.map((m, i) => (i === drag.index ? toggled : m)))
      } else if (drag.type === 'anchors' && drag.index === 0 && drag.set.size === 1 && !closed && nodesRef.current.length >= 2 && !drag.shift) {
        writeNodes(nodesRef.current, { closed: true })
      }
      commitTransaction()
      setDrag(null)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
  }, [drag]) // eslint-disable-line react-hooks/exhaustive-deps

  const begin = (d) => { movedRef.current = false; beginTransaction(); setDrag({ ...d, nodes: nodesRef.current }) }

  const removeNodes = (set) => {
    const cur = nodesRef.current
    const kept = cur.filter((_, i) => !set.has(i))
    if (kept.length < 2) return
    commitNodes(kept)
    setSel([])
  }
  const removeHandle = ({ index, side }) => {
    commitNodes(nodesRef.current.map((n, i) => (i === index ? { ...n, [side]: null, mode: 'none' } : n)))
    setSel([index])
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.closest?.('input, textarea, select, [contenteditable]')) return
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onExit(); return }
      if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'w') { e.preventDefault(); e.stopPropagation(); setVectorEdit({ tool: 'width', handle: null }); return }
      const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
      if (dir && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const { sel: s } = getVectorEdit()
        if (!s.length) return
        e.preventDefault(); e.stopPropagation()
        const dx = dir[0] * (e.shiftKey ? 10 : 1), dy = dir[1] * (e.shiftKey ? 10 : 1)
        const mv = (h) => (h ? { x: h.x + dx, y: h.y + dy } : h)
        if (nudgeTimer.current === null) beginTransaction()
        else clearTimeout(nudgeTimer.current)
        writeNodes(nodesRef.current.map((n, i) => (s.includes(i) ? { ...n, x: n.x + dx, y: n.y + dy, in: mv(n.in), out: mv(n.out) } : n)))
        nudgeTimer.current = setTimeout(() => { nudgeTimer.current = null; commitTransaction() }, 600)
        return
      }
      if (e.key !== 'Delete' && e.key !== 'Backspace') return
      const { sel: s, handle } = getVectorEdit()
      if (!handle && !s.length) return
      e.preventDefault(); e.stopPropagation()
      if (handle) removeHandle(handle)
      else removeNodes(new Set(s))
    }
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      if (nudgeTimer.current !== null) { clearTimeout(nudgeTimer.current); nudgeTimer.current = null; commitTransaction() }
    }
  }, [layer.id, closed]) // eslint-disable-line react-hooks/exhaustive-deps

  const stop = (e) => { e.preventDefault(); e.stopPropagation() }

  const onAnchorDown = (i) => (e) => {
    stop(e)
    if (tool === 'erase') { removeNodes(new Set([i])); return }
    if (tool === 'cut' || tool === 'lasso' || tool === 'paint' || tool === 'width') return
    if (tool === 'bend') { setSel([i]); begin({ type: 'pull', index: i }); return }
    if (e.shiftKey) { setSel(sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]); return }
    const set = sel.includes(i) ? sel : [i]
    setSel(set)
    if (e.altKey) { begin({ type: 'pull', index: i }); return }
    begin({ type: 'anchors', index: i, set: new Set(set), at: local(e), shift: e.shiftKey })
  }

  const onHandleDown = (i, side) => (e) => {
    stop(e)
    if (tool === 'erase') { removeHandle({ index: i, side }); return }
    if (tool !== 'move' && tool !== 'bend') return
    setVectorEdit({ sel: [i], handle: { index: i, side } })
    begin({ type: side, index: i })
  }

  const onSegmentDown = (e) => {
    stop(e)
    const p = local(e)
    const cur = nodesRef.current
    const hit = nearestSegment(cur, closed, p.x, p.y)
    if (!hit) return
    if (tool === 'bend') { setSel([]); begin({ type: 'bend', index: hit.index, t: hit.t, at: p }); return }
    if (tool === 'cut') { commitPieces(cutPath(cur, closed, hit.index, hit.t)); return }
    if (tool === 'erase') { commitPieces(eraseSegment(cur, closed, hit.index)) }
  }

  const onSegmentDoubleClick = (e) => {
    stop(e)
    if (tool !== 'move') return
    const p = local(e)
    const cur = nodesRef.current
    const hit = nearestSegment(cur, closed, p.x, p.y)
    if (!hit) return
    const j = (hit.index + 1) % cur.length
    const { a, mid, b } = splitSegment(cur[hit.index], cur[j], hit.t)
    const next = [...cur]
    next[hit.index] = a; next[j] = b
    next.splice(hit.index + 1, 0, mid)
    commitNodes(next)
    setSel([hit.index + 1])
  }

  const onAnchorDoubleClick = (i) => (e) => {
    stop(e)
    if (tool !== 'move') return
    const cur = nodesRef.current, n = cur[i]
    const toggled = (n.in || n.out) ? { ...n, in: null, out: null } : smoothNode(cur, i, closed)
    if (toggled !== n) commitNodes(cur.map((m, j) => (j === i ? toggled : m)))
  }

  useEffect(() => {
    if (!lasso) return undefined
    const insideOf = (loop) => nodesRef.current.map((n, i) => (pointInPolygon(n.x, n.y, loop) ? i : -1)).filter((i) => i >= 0)
    const onMove = (e) => {
      const p = local(e), box = boxRef.current
      lassoRef.current = box ? corners(box.from, p) : [...lassoRef.current, p]
      setLasso(lassoRef.current)
      if (box) setSel([...new Set([...box.kept, ...insideOf(lassoRef.current)])])
    }
    const onUp = (e) => {
      const loop = lassoRef.current
      if (!boxRef.current && loop.length > 2) {
        const inside = insideOf(loop)
        setSel(e.shiftKey ? [...new Set([...getVectorEdit().sel, ...inside])] : inside)
      }
      lassoRef.current = []
      boxRef.current = null
      setLasso(null)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
  }, [!!lasso]) // eslint-disable-line react-hooks/exhaustive-deps

  const onStageDown = (e) => {
    stop(e)
    if (tool === 'lasso') { lassoRef.current = [local(e)]; setLasso(lassoRef.current); return }
    const kept = e.shiftKey ? sel : []
    setSel(kept)
    if (tool !== 'move' || e.button !== 0) return
    const from = local(e)
    boxRef.current = { from, kept }
    lassoRef.current = [from]
    setLasso(lassoRef.current)
  }

  const accent = 'var(--kol-accent-primary)'
  const cursor = { move: 'default', bend: 'crosshair', cut: 'crosshair', erase: 'crosshair', lasso: 'crosshair', paint: 'crosshair', width: 'crosshair' }[tool]
  const picked = (i, side) => edit.handle?.index === i && edit.handle?.side === side
  const nodeTools = tool !== 'paint' && tool !== 'width'

  return (
    <>
      <svg
        width="100%" height="100%"
        viewBox={`0 0 ${viewW} ${viewH}`}
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, zIndex: 120, pointerEvents: 'none' }}
        data-vector-overlay data-vector-tool={tool}
      >
        <rect x={0} y={0} width={viewW} height={viewH} fill="transparent" style={{ pointerEvents: 'all', cursor }} onMouseDown={onStageDown} data-vector-stage />
        <g transform={`translate(${layer.x} ${layer.y})`}>
          {tool === 'paint' && <PaintLayer engine={engine} layer={layer} zoom={zoom} local={local} updateLayer={updateLayer} beginTransaction={beginTransaction} commitTransaction={commitTransaction} />}
          {nodeTools && (
            <path
              d={pathD(nodes, closed)}
              fill="none" stroke="transparent" strokeWidth={12 / zoom}
              style={{ pointerEvents: 'stroke', cursor }}
              onMouseDown={onSegmentDown}
              onDoubleClick={onSegmentDoubleClick}
              data-vector-segments
            />
          )}
          {tool === 'width' && <WidthLayer engine={engine} layer={layer} zoom={zoom} local={local} updateLayer={updateLayer} beginTransaction={beginTransaction} commitTransaction={commitTransaction} />}
          {nodeTools && <g transform={`translate(${-layer.x} ${-layer.y})`}><PickFrame spots={spots} /></g>}
          {nodeTools && nodes.map((n, i) => (
            <g key={`h${i}`}>
              {['in', 'out'].map((side) => n[side] && (
                <g key={side}>
                  <line x1={n.x} y1={n.y} x2={n[side].x} y2={n[side].y} stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.7} />
                  <OverlayMark shape={handleMark} x={n[side].x} y={n[side].y} size={VECTOR_KNOB} px={px} picked={picked(i, side)}
                    style={{ pointerEvents: 'auto', cursor: tool === 'erase' ? 'crosshair' : 'move' }}
                    onMouseDown={onHandleDown(i, side)}
                    data-vector-handle={`${i}:${side}`} data-selected={picked(i, side) || undefined} />
                </g>
              ))}
            </g>
          ))}
          {nodeTools && nodes.map((n, i) => (
            <OverlayMark key={`a${i}`}
              shape={markOf(pointMark, n)} x={n.x} y={n.y} size={VECTOR_ANCHOR} px={px}
              picked={sel.includes(i) && !edit.handle}
              style={{ pointerEvents: 'auto', cursor: tool === 'move' ? 'move' : cursor }}
              onMouseDown={onAnchorDown(i)}
              onDoubleClick={onAnchorDoubleClick(i)}
              data-vector-anchor={i} data-selected={sel.includes(i) || undefined} />
          ))}
          {lasso && lasso.length > 1 && (boxRef.current ? <PickArea points={lasso} /> : (
            <polyline points={lasso.map((p) => `${p.x},${p.y}`).join(' ')} fill="color-mix(in srgb, var(--kol-accent-primary) 12%, transparent)"
              stroke={accent} strokeWidth={1} strokeDasharray={`${4 / zoom} ${3 / zoom}`} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
      <VectorStrip tool={edit.tool} bending={tool === 'bend'} onTool={(t) => setVectorEdit({ tool: t, handle: null })} onExit={onExit} closed={closed} />
    </>
  )
}

const GROUPS = [
  [{ id: 'move', icon: 'pointer-node', label: 'Move' }, { id: 'lasso', icon: 'lasso', label: 'Lasso' }],
  [{ id: 'paint', icon: 'paint-bucket', label: 'Paint' }, { id: 'bend', icon: 'bezier', label: 'Bend' }, { id: 'cut', icon: 'scissors', label: 'Cut' }, { id: 'erase', icon: 'eraser', label: 'Erase' }],
]

function dockRect() {
  let el = document.querySelector('button[aria-label="Select"]')
  while (el && el.getBoundingClientRect().width < 300) el = el.parentElement
  return el?.getBoundingClientRect() ?? null
}

function VectorStrip({ tool, bending, onTool, onExit }) {
  const [at, setAt] = useState(null)
  const [more, setMore] = useState(false)
  const moreRef = useRef(null)
  useLayoutEffect(() => {
    const place = () => { const r = dockRect(); setAt(r ? { left: r.left + r.width / 2, bottom: window.innerHeight - r.top + 8 } : { left: window.innerWidth / 2, bottom: 72 }) }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [])
  if (!at) return null
  const lit = (id) => (id === 'bend' ? bending || tool === 'bend' : tool === id && !bending)
  return createPortal(
    <div data-vector-strip className="kol-overlay-surface fixed z-40 flex bg-(--kol-surface-secondary) -translate-x-1/2 items-center gap-1 rounded-[var(--kol-radius-12)] p-1"
      style={{ left: at.left, bottom: at.bottom }} onMouseDown={(e) => e.stopPropagation()}>
      {GROUPS.map((group, g) => (
        <span key={g} className="flex items-center gap-1">
          {g > 0 && <Divider variant="vertical" height={20} color="var(--kol-ui-line)" className="mx-1" />}
          {group.map((t) => (
            <Button key={t.id} variant={lit(t.id) ? 'primary' : 'ghost'} aria-pressed={lit(t.id)} data-vector-tool-button={t.id} onClick={() => onTool(t.id)}>
              <IconLoader name={t.icon} size={16} />{t.label}
            </Button>
          ))}
        </span>
      ))}
      <Divider variant="vertical" height={20} color="var(--kol-ui-line)" className="mx-1" />
      <span ref={moreRef} className="flex">
        <Button variant={tool === 'width' ? 'primary' : 'ghost'} aria-haspopup="menu" aria-expanded={more} data-vector-tool-button="more" onClick={() => setMore((o) => !o)}>
          More<IconLoader name="chevron-down" size={12} />
        </Button>
      </span>
      <Menu aria-label="More vector tools" anchor={moreRef} open={more} onClose={() => setMore(false)} onSelect={(r) => r.run?.()}
        groups={[[
          { label: 'Shape builder', icon: 'shapes', shortcut: 'M', run: () => { onExit(); window.dispatchEvent(new CustomEvent('kol:shape-builder')) } },
          { label: 'Variable width', icon: 'stroke-weight', shortcut: '⇧W', check: tool === 'width', run: () => onTool('width') },
        ]]} />
      <Divider variant="vertical" height={20} color="var(--kol-ui-line)" className="mx-1" />
      <Button variant="ghost" iconOnly="x" aria-label="Done" data-vector-tool-button="exit" onClick={onExit} />
    </div>,
    document.body,
  )
}

const FALLBACK = '#D9D9D9'

function PaintLayer({ engine, layer, local, updateLayer, beginTransaction, commitTransaction }) {
  const { loopsOf, toggleRegion } = engine
  const [over, setOver] = useState(null)
  const loops = loopsOf(layer.nodes, !!layer.closed)
  const press = (e) => {
    e.preventDefault(); e.stopPropagation()
    const p = local(e)
    const next = toggleRegion(layer, p.x, p.y, layer.color ?? FALLBACK)
    if (!next) return
    beginTransaction()
    updateLayer(layer.id, { regions: next })
    commitTransaction()
  }
  return [...loops].reverse().map((l, i) => (
    <path key={i} d={l.d}
      fill={over === i ? 'color-mix(in srgb, var(--kol-accent-primary) 24%, transparent)' : 'transparent'}
      stroke="none" style={{ pointerEvents: 'all', cursor: 'crosshair' }}
      onMouseEnter={() => setOver(i)} onMouseLeave={() => setOver((o) => (o === i ? null : o))}
      onMouseDown={press} data-vector-region={i} />
  ))
}

const DOT = 7

function WidthLayer({ engine, layer, zoom, local, updateLayer, beginTransaction, commitTransaction }) {
  const { segCount, widthAtPlace } = engine
  const [drag, setDrag] = useState(null)
  const ref = useRef(layer); ref.current = layer
  const closed = !!layer.closed
  const nodes = layer.nodes ?? []
  const widths = layer.widths ?? []
  const base = layer.strokeWidth ?? 2
  const total = segCount(nodes, closed)
  const at2xy = (at) => { const s = Math.min(total - 1, Math.max(0, Math.floor(at))); return pointOnSegment(nodes[s], nodes[(s + 1) % nodes.length], at - s) }

  useEffect(() => {
    if (!drag) return undefined
    const onMove = (e) => {
      const p = local(e)
      const l = ref.current, list = [...(l.widths ?? [])]
      const cur = list[drag.index]
      if (!cur) return
      if (drag.mode === 'slide') {
        const hit = nearestSegment(l.nodes, !!l.closed, p.x, p.y)
        if (hit) list[drag.index] = { ...cur, at: hit.index + hit.t }
      } else {
        const c = at2xy(cur.at)
        list[drag.index] = { ...cur, w: Math.max(0.5, Math.round(2 * Math.hypot(p.x - c.x, p.y - c.y) * 10) / 10) }
      }
      updateLayer(l.id, { widths: list })
    }
    const onUp = () => { commitTransaction(); setDrag(null) }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
  }, [drag]) // eslint-disable-line react-hooks/exhaustive-deps

  const stop = (e) => { e.preventDefault(); e.stopPropagation() }
  const onStroke = (e) => {
    stop(e)
    const p = local(e)
    const hit = nearestSegment(nodes, closed, p.x, p.y)
    if (!hit) return
    const at = hit.index + hit.t
    beginTransaction()
    const list = [...widths, { at, w: widthAtPlace(nodes, closed, widths, at, base) }]
    updateLayer(layer.id, { widths: list })
    setDrag({ index: list.length - 1, mode: 'width' })
  }
  const onDot = (index, mode) => (e) => {
    stop(e)
    beginTransaction()
    if (e.altKey) { updateLayer(layer.id, { widths: widths.filter((_, i) => i !== index) }); commitTransaction(); return }
    setDrag({ index, mode })
  }

  const accent = 'var(--kol-accent-primary)'
  return (
    <>
      <path d={pathD(nodes, closed)} fill="none" stroke="transparent" strokeWidth={Math.max(16 / zoom, base)}
        style={{ pointerEvents: 'stroke', cursor: 'crosshair' }} onMouseDown={onStroke} data-vector-width-stroke />
      {widths.map((wp, i) => {
        const c = at2xy(wp.at), d = at2xy(Math.min(total, wp.at + 0.01)), b = at2xy(Math.max(0, wp.at - 0.01))
        const tx = d.x - b.x, ty = d.y - b.y, len = Math.hypot(tx, ty) || 1
        const nx = -ty / len, ny = tx / len, h = wp.w / 2
        return (
          <g key={i} data-vector-width-point={i}>
            <line x1={c.x + nx * h} y1={c.y + ny * h} x2={c.x - nx * h} y2={c.y - ny * h} stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke" />
            {[1, -1].map((sgn) => (
              <OverlayMark key={sgn} x={c.x + sgn * nx * h} y={c.y + sgn * ny * h} size={DOT} px={1 / zoom}
                style={{ pointerEvents: 'auto', cursor: 'ew-resize' }} onMouseDown={onDot(i, 'width')} data-vector-width-edge={i} />
            ))}
            <OverlayMark x={c.x} y={c.y} size={DOT} px={1 / zoom} picked
              style={{ pointerEvents: 'auto', cursor: 'move' }} onMouseDown={onDot(i, 'slide')} data-vector-width-mid={i} />
          </g>
        )
      })}
    </>
  )
}

const ANCHOR = 10
const KNOB = 10

function NodeEdit({
  layer, layers, viewW, viewH, toVirtual,
  updateLayer, beginTransaction, commitTransaction, onExit, pointMark = 'square', handleMark = 'round', onPicked,
}) {
  const paths = layers ?? [layer]
  const [picks, setPicks] = useState([])
  const [drag, setDrag] = useState(null)
  const [area, setArea] = useState(null)
  const movedRef = useRef(false)
  const pathsRef = useRef(paths)
  const picksRef = useRef(picks)
  pathsRef.current = paths
  picksRef.current = picks

  const zoom = useContext(CanvasZoomContext)
  const px = 1 / zoom

  const pathOf = (id) => pathsRef.current.find((l) => l.id === id)
  const holds = (list, id, index) => list.some((p) => p.id === id && p.index === index)
  const at = (e) => { const { vx, vy } = toVirtual(e.clientX, e.clientY); return { x: vx, y: vy } }

  const writeNodes = (l, nodes) => {
    const norm = normalizePathRings(nodes, l.holes)
    updateLayer(l.id, { nodes: norm.nodes, holes: norm.holes, x: l.x + norm.dx, y: l.y + norm.dy, w: norm.w, h: norm.h })
  }
  const writePicked = (list, change) => {
    beginTransaction()
    for (const l of pathsRef.current) {
      if (list.some((p) => p.id === l.id)) writeNodes(l, l.nodes.map((n, i) => (holds(list, l.id, i) ? change(n, l) : n)))
    }
    commitTransaction()
  }

  const spots = picks.flatMap(({ id, index }) => {
    const l = paths.find((p) => p.id === id), node = l?.nodes?.[index]
    return node ? [{ id, index, node, x: l.x + node.x, y: l.y + node.y }] : []
  })
  usePicked(onPicked, spots, (change) => writePicked(picksRef.current, change))

  useEffect(() => {
    if (!drag) return undefined
    const onMove = (e) => {
      movedRef.current = true
      const p = at(e)
      if (drag.type === 'anchor') {
        const dx = p.x - drag.at.x, dy = p.y - drag.at.y
        for (const l of drag.paths) {
          if (drag.picks.some((k) => k.id === l.id)) updateLayer(l.id, { nodes: l.nodes.map((n, i) => (holds(drag.picks, l.id, i) ? shiftNode(n, dx, dy) : n)) })
        }
        return
      }
      const l = pathOf(drag.id)
      const x = p.x - l.x, y = p.y - l.y
      updateLayer(l.id, { nodes: l.nodes.map((n, i) => {
        if (i !== drag.index) return n
        if (drag.type === 'extract') return { ...n, out: { x, y }, in: { x: 2 * n.x - x, y: 2 * n.y - y } }
        const other = otherHandle(n, drag.type, x, y, e.altKey ? 'none' : modeOf(n))
        return drag.type === 'out' ? { ...n, out: { x, y }, in: other } : { ...n, in: { x, y }, out: other }
      }) })
    }
    const onUp = () => {
      const l = pathOf(drag.id)
      if (movedRef.current) {
        for (const path of pathsRef.current) if (drag.picks.some((k) => k.id === path.id)) writeNodes(path, path.nodes)
      } else if (drag.type === 'anchor' && drag.index === 0 && drag.picks.length === 1 && !l.closed && l.nodes.length >= 2) {
        updateLayer(l.id, { closed: true })
      }
      commitTransaction()
      setDrag(null)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
  }, [drag, toVirtual, updateLayer, commitTransaction]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!area) return undefined
    const onMove = (e) => {
      const to = at(e), loop = corners(area.from, to)
      const inside = pathsRef.current.flatMap((l) => (l.nodes ?? []).flatMap((n, index) => (pointInPolygon(l.x + n.x, l.y + n.y, loop) && !holds(area.kept, l.id, index) ? [{ id: l.id, index }] : [])))
      setPicks([...area.kept, ...inside])
      setArea((a) => a && { ...a, to })
    }
    const onUp = () => setArea(null)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
  }, [!!area]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.closest?.('input, textarea, select, [contenteditable]')) return
      if (e.key === 'Escape') {
        e.preventDefault(); e.stopPropagation()
        onExit()
        return
      }
      const list = picksRef.current
      if ((e.key !== 'Delete' && e.key !== 'Backspace') || !list.length) return
      e.preventDefault(); e.stopPropagation()
      const cut = pathsRef.current.flatMap((l) => {
        const kept = (l.nodes ?? []).filter((_, i) => !holds(list, l.id, i))
        return kept.length < (l.nodes?.length ?? 0) && kept.length >= 2 ? [[l, kept]] : []
      })
      if (!cut.length) return
      beginTransaction()
      cut.forEach(([l, kept]) => writeNodes(l, kept))
      commitTransaction()
      setPicks([])
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [updateLayer, beginTransaction, commitTransaction, onExit]) // eslint-disable-line react-hooks/exhaustive-deps

  const press = (e) => {
    e.preventDefault(); e.stopPropagation()
    document.activeElement?.blur?.()
  }

  const startDrag = (type, id, index) => (e) => {
    press(e)
    const mine = holds(picks, id, index)
    if (type === 'anchor' && e.shiftKey) {
      setPicks(mine ? picks.filter((p) => p.id !== id || p.index !== index) : [...picks, { id, index }])
      return
    }
    const list = type === 'anchor' && mine && !e.altKey ? picks : [{ id, index }]
    setPicks(list)
    movedRef.current = false
    beginTransaction()
    setDrag({ type: type === 'anchor' && e.altKey ? 'extract' : type, id, index, picks: list, paths: pathsRef.current, at: at(e) })
  }

  const onStageDown = (e) => {
    press(e)
    const kept = e.shiftKey ? picks : []
    setPicks(kept)
    if (e.button === 0) setArea({ from: at(e), to: null, kept })
  }

  const commitNodes = (l, nodes) => { beginTransaction(); writeNodes(l, nodes); commitTransaction() }

  const onSegmentDoubleClick = (id) => (e) => {
    press(e)
    const l = pathOf(id), p = at(e), cur = l.nodes
    const hit = nearestSegment(cur, !!l.closed, p.x - l.x, p.y - l.y)
    if (!hit) return
    const j = (hit.index + 1) % cur.length
    const { a, mid, b } = splitSegment(cur[hit.index], cur[j], hit.t)
    const next = [...cur]
    next[hit.index] = a
    next[j] = b
    next.splice(hit.index + 1, 0, mid)
    commitNodes(l, next)
    setPicks([{ id, index: hit.index + 1 }])
  }

  const onAnchorDoubleClick = (id, index) => (e) => {
    press(e)
    const l = pathOf(id), n = l.nodes[index]
    const toggled = n.in || n.out ? { ...n, in: null, out: null } : smoothNode(l.nodes, index, !!l.closed)
    if (toggled === n) return
    beginTransaction()
    updateLayer(id, { nodes: l.nodes.map((m, i) => (i === index ? toggled : m)) })
    commitTransaction()
  }

  return (
    <svg
      width="100%" height="100%"
      viewBox={`0 0 ${viewW} ${viewH}`}
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, zIndex: 120, pointerEvents: 'none' }}
    >
      <rect x={0} y={0} width={viewW} height={viewH} fill="transparent" style={{ pointerEvents: 'all' }} onMouseDown={onStageDown} data-path-stage />
      {paths.map((l) => (
        <path key={l.id} transform={`translate(${l.x} ${l.y})`} d={pathD(l.nodes, !!l.closed)} fill="none" stroke="transparent" strokeWidth={12 * px}
          style={{ pointerEvents: 'stroke' }} onMouseDown={press} onDoubleClick={onSegmentDoubleClick(l.id)} />
      ))}
      <PickFrame spots={spots} />
      {paths.map((l) => (
        <g key={l.id} transform={`translate(${l.x} ${l.y})`}>
          {(l.nodes ?? []).map((n, i) => ['in', 'out'].map((side) => n[side] && (
            <g key={`${i}${side}`}>
              <line x1={n.x} y1={n.y} x2={n[side].x} y2={n[side].y} stroke="var(--kol-accent-primary)" strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.7} />
              <OverlayMark shape={handleMark} x={n[side].x} y={n[side].y} size={KNOB} px={px}
                style={{ pointerEvents: 'auto', cursor: 'move' }} onMouseDown={startDrag(side, l.id, i)} />
            </g>
          )))}
          {(l.nodes ?? []).map((n, i) => (
            <OverlayMark key={i} shape={markOf(pointMark, n)} x={n.x} y={n.y} size={ANCHOR} px={px} picked={holds(picks, l.id, i)}
              style={{ pointerEvents: 'auto', cursor: 'move' }} onMouseDown={startDrag('anchor', l.id, i)} onDoubleClick={onAnchorDoubleClick(l.id, i)} />
          ))}
        </g>
      ))}
      {area?.to && <PickArea points={corners(area.from, area.to)} />}
    </svg>
  )
}
