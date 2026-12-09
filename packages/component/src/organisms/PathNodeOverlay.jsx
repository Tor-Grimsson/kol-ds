import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'
import {
  normalizePathRings, pathD, nearestSegmentT, splitSegment, smoothNode, nearestSegment, pointInPolygon, pointOnSegment,
} from '../hooks/pathMath.js'
import Button from '../atoms/Button.jsx'
import Divider from '../atoms/Divider.jsx'
import { Menu } from '../molecules/Menu.jsx'

/**
 * PathNodeOverlay — editing inside a path layer, over the stage.
 *
 * Two editors behind one name, picked by `engine`:
 *
 * - With `engine`, the vector-edit tool carried from kol-fxr (`compose/vector/PathNodeOverlay.jsx`, plan 58 and 59;
 *   PathNodeOverlayVectorTool, 2026-12-09): the modes Move, Lasso, Bend (and Cmd held in Move), Cut, Erase, Paint and
 *   Width, its tool strip (VectorStrip, portalled above the app's toolbar), several nodes selected, a handle selected
 *   and deleted, per-node handle modes, arrow nudge, Shift+W. Its doc is VectorEdit's below.
 * - Without it, the one-node editor KOL has shipped since 2026-09-03 (NodeEdit below), unchanged.
 *
 * The DS draws; the app keeps its engine (ARCHITECTURE §10). `engine` is one object the app builds once (a stable
 * reference, e.g. at module level) from its own modules:
 *
 *   the edit store  getVectorEdit() => { layerId, tool, sel, handle }
 *                   setVectorEdit(patch | fn), resetVectorEdit()
 *                   useVectorEdit(), a hook returning the same state
 *                   modeOf(node) => 'none' | 'angle' | 'mirror'
 *                   otherHandle(node, side, x, y, mode) => { x, y } | null
 *   path edits      bendSegment(a, b, t, dx, dy) => { a, b }
 *                   cutPath(nodes, closed, index, t) => [{ nodes, closed }]
 *                   eraseSegment(nodes, closed, index) => [{ nodes, closed }]
 *   paint           shiftRegions(regions, dx, dy) => regions
 *                   loopsOf(nodes, closed) => [{ d, area, contains(x, y) }]
 *                   toggleRegion(layer, x, y, color) => regions | null
 *   width           segCount(nodes, closed) => number
 *                   widthAtPlace(nodes, closed, widths, at, base) => number
 *
 * The geometry both editors share (pathD, normalizePathRings, splitSegment, smoothNode, nearestSegment,
 * pointInPolygon, pointOnSegment) is KOL's, `hooks/pathMath.js`.
 *
 * @param {Object} layer - The path layer: `{ id, x, y, w, h, nodes, holes?, closed?, regions?, widths?, strokeWidth?, color? }` in virtual px, nodes layer-local
 * @param {number} viewW - The stage's virtual width (the SVG viewBox)
 * @param {number} viewH - The stage's virtual height
 * @param {Function} toVirtual - `(clientX, clientY) => { vx, vy }` — the consumer's screen→virtual mapping
 * @param {Function} updateLayer - `(id, patch) => void` — the live write, called on every move
 * @param {Function} beginTransaction - Opens one undo entry
 * @param {Function} commitTransaction - Closes it (a no-move drag still brackets)
 * @param {Function} addLayer - `(type, fields) => id`, for the second path a cut leaves (with `engine`)
 * @param {Function} select - `(id) => void`, to keep this path selected after a cut made another (with `engine`)
 * @param {Function} onExit - Escape (and the strip's X) — leave node editing
 * @param {Object} engine - The app's vector engine, as above; without it the one-node editor
 */
export default function PathNodeOverlay(props) {
  return props.engine ? <VectorEdit {...props} /> : <NodeEdit {...props} />
}

/* ── the vector-edit tool (with an engine) ─────────────────────────── */

/**
 * VectorEdit — editing inside a path, after Figma's vector edit (plan 58, 2026-11-28; the user's shots).
 *
 * fxr's own from plan 58 W1.1 to 2026-12-09, KOL's again since (PathNodeOverlayVectorTool): anchors and
 * handles over the stage in the 1080-virtual space, screen-constant under zoom, every drag ONE undo entry through
 * `beginTransaction` / `commitTransaction`. What it does is now by TOOL (the strip above the toolbar, VectorStrip):
 *
 *   Move    click an anchor to select it (Shift adds or removes); drag moves every selected node. Click a handle end
 *           to select it; drag adjusts it, the other side following the node's handle mode (none, angle, mirror;
 *           Alt breaks it for that drag). Delete removes the selected handle, else the selected nodes (2 are kept).
 *           Double click an anchor: corner or smooth. Double click a segment: a new node there. Click the first
 *           anchor of an open path: it closes. Alt-drag an anchor: pull handles out of it.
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
const VECTOR_ANCHOR = 9   /* screen px, the anchor's diameter */
const VECTOR_KNOB = 7     /* screen px, a handle end's diamond */

function VectorEdit({
  layer, viewW, viewH, toVirtual,
  updateLayer, beginTransaction, commitTransaction, addLayer, select, onExit, engine,
}) {
  const { getVectorEdit, setVectorEdit, resetVectorEdit, useVectorEdit, modeOf, otherHandle, bendSegment, cutPath, eraseSegment, shiftRegions } = engine
  const edit = useVectorEdit()
  const [drag, setDrag] = useState(null)
  const [cmd, setCmd] = useState(false)
  const [lasso, setLasso] = useState(null) /* [{x, y}] in layer-local units while a loop is drawn */
  const movedRef = useRef(false)
  const lassoRef = useRef([]) /* the loop's points, read by the mouse-up outside React's render */
  const nudgeTimer = useRef(null) /* the open arrow-nudge run's commit timer */

  const zoom = useContext(CanvasZoomContext)
  const anchor = VECTOR_ANCHOR / zoom
  const knob = VECTOR_KNOB / zoom

  /* latest geometry for the window listeners */
  const nodesRef = useRef(layer.nodes)
  const holesRef = useRef(layer.holes)
  const posRef = useRef({ x: layer.x, y: layer.y })
  nodesRef.current = layer.nodes
  holesRef.current = layer.holes
  const regionsRef = useRef(layer.regions); regionsRef.current = layer.regions
  posRef.current = { x: layer.x, y: layer.y }
  const closed = !!layer.closed
  const nodes = layer.nodes ?? []

  /* the store names this path while it is edited; leaving clears it */
  useEffect(() => {
    setVectorEdit({ layerId: layer.id, tool: 'move', sel: [], handle: null })
    return resetVectorEdit
  }, [layer.id])

  /* Cmd held in Move is Bend (Figma) */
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

  /* re-origin and write: the box follows the drawn curve */
  const writeNodes = (nextNodes, extra = {}) => {
    const isClosed = 'closed' in extra ? extra.closed : closed
    const norm = normalizePathRings(nextNodes, holesRef.current, isClosed)
    updateLayer(layer.id, {
      nodes: norm.nodes, holes: norm.holes,
      x: posRef.current.x + norm.dx, y: posRef.current.y + norm.dy, w: norm.w, h: norm.h,
      /* the painted regions' seeds are layer-local too: they move with the re-origin */
      ...(regionsRef.current?.length ? { regions: shiftRegions(regionsRef.current, -norm.dx, -norm.dy) } : {}),
      ...extra,
    })
  }
  /* one change, one undo entry */
  const commitNodes = (nextNodes, extra) => { beginTransaction(); writeNodes(nextNodes, extra); commitTransaction() }

  /* a cut or an erase left one piece or two: this layer takes the first, a new path the second */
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

  /* ── drags ─────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (!drag) return undefined
    const onMove = (e) => {
      movedRef.current = true
      const p = local(e)
      const from = drag.nodes /* the nodes as the drag began */
      let next = from
      if (drag.type === 'anchors') {
        const dx = p.x - drag.at.x, dy = p.y - drag.at.y
        next = from.map((n, i) => (drag.set.has(i) ? {
          ...n, x: n.x + dx, y: n.y + dy,
          in: n.in ? { x: n.in.x + dx, y: n.in.y + dy } : null,
          out: n.out ? { x: n.out.x + dx, y: n.out.y + dy } : null,
        } : n))
      } else if (drag.type === 'pull') {
        /* handles pulled out of an anchor, symmetric; the anchor stays */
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
        /* a click with Bend on an anchor: corner or smooth */
        const cur = nodesRef.current, n = cur[drag.index]
        const toggled = (n.in || n.out) ? { ...n, in: null, out: null } : smoothNode(cur, drag.index, closed)
        if (toggled !== n) writeNodes(cur.map((m, i) => (i === drag.index ? toggled : m)))
      } else if (drag.type === 'anchors' && drag.index === 0 && drag.set.size === 1 && !closed && nodesRef.current.length >= 2 && !drag.shift) {
        /* a plain click on the first anchor of an open path closes it (the pen's gesture) */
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

  /* ── removing ──────────────────────────────────────────────────────── */
  const removeNodes = (set) => {
    const cur = nodesRef.current
    const kept = cur.filter((_, i) => !set.has(i))
    if (kept.length < 2) return /* a drawable minimum */
    commitNodes(kept)
    setSel([])
  }
  /* one handle goes; the node's mode becomes 'none' so the other side is left as it is */
  const removeHandle = ({ index, side }) => {
    commitNodes(nodesRef.current.map((n, i) => (i === index ? { ...n, [side]: null, mode: 'none' } : n)))
    setSel([index])
  }

  /* Delete and Escape, capture phase: before the editor's delete-layer and deselect */
  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.closest?.('input, textarea, select, [contenteditable]')) return
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onExit(); return }
      /* ⇧W: Variable width (Figma's key) */
      if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'w') { e.preventDefault(); e.stopPropagation(); setVectorEdit({ tool: 'width', handle: null }); return }
      /* arrows nudge the selected nodes, 1 unit (10 with Shift); a run within 600 ms is one undo entry (plan 59 4.1) */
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

  /* ── presses ───────────────────────────────────────────────────────── */
  const stop = (e) => { e.preventDefault(); e.stopPropagation() }

  const onAnchorDown = (i) => (e) => {
    stop(e)
    if (tool === 'erase') { removeNodes(new Set([i])); return }
    if (tool === 'cut' || tool === 'lasso' || tool === 'paint' || tool === 'width') return
    if (tool === 'bend') { setSel([i]); begin({ type: 'pull', index: i }); return }
    if (e.shiftKey) { setSel(sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]); return }
    const set = sel.includes(i) ? sel : [i]
    setSel(set)
    /* Alt-drag pulls fresh handles out instead of moving */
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

  /* double click a segment in Move: a new node there, shape kept (de Casteljau) */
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

  /* double click an anchor in Move: corner or smooth; the anchor never moves */
  const onAnchorDoubleClick = (i) => (e) => {
    stop(e)
    if (tool !== 'move') return
    const cur = nodesRef.current, n = cur[i]
    const toggled = (n.in || n.out) ? { ...n, in: null, out: null } : smoothNode(cur, i, closed)
    if (toggled !== n) commitNodes(cur.map((m, j) => (j === i ? toggled : m)))
  }

  /* ── lasso: a freehand loop over the whole stage ───────────────────── */
  useEffect(() => {
    if (!lasso) return undefined
    const onMove = (e) => { const p = local(e); lassoRef.current = [...lassoRef.current, p]; setLasso(lassoRef.current) }
    const onUp = (e) => {
      const loop = lassoRef.current
      if (loop.length > 2) {
        const inside = nodesRef.current.map((n, i) => (pointInPolygon(n.x, n.y, loop) ? i : -1)).filter((i) => i >= 0)
        setSel(e.shiftKey ? [...new Set([...getVectorEdit().sel, ...inside])] : inside)
      }
      lassoRef.current = []
      setLasso(null)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
  }, [!!lasso]) // eslint-disable-line react-hooks/exhaustive-deps

  /* a press on the empty stage: Lasso starts its loop, Move clears the selection */
  const onStageDown = (e) => {
    stop(e)
    if (tool === 'lasso') { lassoRef.current = [local(e)]; setLasso(lassoRef.current); return }
    if (!e.shiftKey) setSel([])
  }

  const accent = 'var(--kol-accent-primary)'
  const cursor = { move: 'default', bend: 'crosshair', cut: 'crosshair', erase: 'crosshair', lasso: 'crosshair', paint: 'crosshair', width: 'crosshair' }[tool]
  const diamond = (x, y) => `${x},${y - knob / 2} ${x + knob / 2},${y} ${x},${y + knob / 2} ${x - knob / 2},${y}`
  const picked = (i, side) => edit.handle?.index === i && edit.handle?.side === side
  /* the tools that act on the path's own geometry draw the anchors; Paint and Width draw their own marks */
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
        {/* a press on the empty stage stays in node editing (Figma): the Lasso starts its loop there, the other tools
            clear the node selection. Under the path's own marks, so they take their presses first. */}
        <rect x={0} y={0} width={viewW} height={viewH} fill="transparent" style={{ pointerEvents: 'all', cursor }} onMouseDown={onStageDown} data-vector-stage />
        <g transform={`translate(${layer.x} ${layer.y})`}>
          {tool === 'paint' && <PaintLayer engine={engine} layer={layer} zoom={zoom} local={local} updateLayer={updateLayer} beginTransaction={beginTransaction} commitTransaction={commitTransaction} />}
          {/* an invisible fat stroke is the segment's hit area (~12 screen px) */}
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
          {/* handle leashes and their ends (Figma's diamonds) */}
          {nodeTools && nodes.map((n, i) => (
            <g key={`h${i}`}>
              {['in', 'out'].map((side) => n[side] && (
                <g key={side}>
                  <line x1={n.x} y1={n.y} x2={n[side].x} y2={n[side].y} stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.7} />
                  <polygon points={diamond(n[side].x, n[side].y)} fill={picked(i, side) ? accent : 'white'} stroke={accent}
                    strokeWidth={1} vectorEffect="non-scaling-stroke"
                    style={{ pointerEvents: 'auto', cursor: tool === 'erase' ? 'crosshair' : 'move' }}
                    onMouseDown={onHandleDown(i, side)}
                    data-vector-handle={`${i}:${side}`} data-selected={picked(i, side) || undefined} />
                </g>
              ))}
            </g>
          ))}
          {/* anchors (Figma's round ones) */}
          {nodeTools && nodes.map((n, i) => (
            <circle key={`a${i}`}
              cx={n.x} cy={n.y} r={anchor / 2}
              fill={sel.includes(i) && !edit.handle ? accent : 'white'}
              stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke"
              style={{ pointerEvents: 'auto', cursor: tool === 'move' ? 'move' : cursor }}
              onMouseDown={onAnchorDown(i)}
              onDoubleClick={onAnchorDoubleClick(i)}
              data-vector-anchor={i} data-selected={sel.includes(i) || undefined} />
          ))}
          {lasso && lasso.length > 1 && (
            <polyline points={lasso.map((p) => `${p.x},${p.y}`).join(' ')} fill="color-mix(in srgb, var(--kol-accent-primary) 12%, transparent)"
              stroke={accent} strokeWidth={1} strokeDasharray={`${4 / zoom} ${3 / zoom}`} vectorEffect="non-scaling-stroke" />
          )}
        </g>
      </svg>
      <VectorStrip tool={edit.tool} bending={tool === 'bend'} onTool={(t) => setVectorEdit({ tool: t, handle: null })} onExit={onExit} closed={closed} />
    </>
  )
}

/* THE VECTOR TOOL STRIP (plan 58 W2.1; the user's Figma shot, 2026-11-28): while a path's nodes are edited it floats
   just above the main toolbar: Move, Lasso, then Paint, Bend, Cut, Erase, then More (Shape builder, Variable width),
   then X; the active tool is filled. Held Cmd in Move lights Bend for as long as it is held. Drawn through a portal:
   the overlay that owns it lives inside the zoomed canvas, the strip does not zoom or pan.
   Shape builder works on several selected shapes, not inside one path: its row leaves node editing and opens it
   (`kol:shape-builder`, compose/vector/ShapeBuilder.jsx). */
const GROUPS = [
  [{ id: 'move', icon: 'pointer-node', label: 'Move' }, { id: 'lasso', icon: 'lasso', label: 'Lasso' }],
  [{ id: 'paint', icon: 'paint-bucket', label: 'Paint' }, { id: 'bend', icon: 'bezier', label: 'Bend' }, { id: 'cut', icon: 'scissors', label: 'Cut' }, { id: 'erase', icon: 'eraser', label: 'Erase' }],
]

/* the main toolbar's box on screen: the strip sits centred 8 above it */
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
            <Button key={t.id} tone={lit(t.id) ? 'primary' : 'ghost'} aria-pressed={lit(t.id)} data-vector-tool-button={t.id} onClick={() => onTool(t.id)}>
              <IconLoader name={t.icon} size={16} />{t.label}
            </Button>
          ))}
        </span>
      ))}
      <Divider variant="vertical" height={20} color="var(--kol-ui-line)" className="mx-1" />
      <span ref={moreRef} className="flex">
        <Button tone={tool === 'width' ? 'primary' : 'ghost'} aria-haspopup="menu" aria-expanded={more} data-vector-tool-button="more" onClick={() => setMore((o) => !o)}>
          More<IconLoader name="chevron-down" size={12} />
        </Button>
      </span>
      <Menu aria-label="More vector tools" anchor={moreRef} open={more} onClose={() => setMore(false)} onSelect={(r) => r.run?.()}
        groups={[[
          { label: 'Shape builder', icon: 'shapes', shortcut: 'M', run: () => { onExit(); window.dispatchEvent(new CustomEvent('kol:shape-builder')) } },
          { label: 'Variable width', icon: 'stroke-weight', shortcut: '⇧W', check: tool === 'width', run: () => onTool('width') },
        ]]} />
      <Divider variant="vertical" height={20} color="var(--kol-ui-line)" className="mx-1" />
      <Button tone="ghost" iconOnly="x" aria-label="Done" data-vector-tool-button="exit" onClick={onExit} />
    </div>,
    document.body,
  )
}

/* PAINT (plan 58 W5.1), the overlay's part: with the Paint tool every area the path's line encloses can be pressed.
   A press fills it with the path's fill colour (a path with no fill takes a light grey); a press on a filled area
   clears it. One press, one undo entry. Drawn inside the overlay's layer-local group. */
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
  /* largest first, so a small area inside a big one is on top and takes its own press */
  return [...loops].reverse().map((l, i) => (
    <path key={i} d={l.d}
      fill={over === i ? 'color-mix(in srgb, var(--kol-accent-primary) 24%, transparent)' : 'transparent'}
      stroke="none" style={{ pointerEvents: 'all', cursor: 'crosshair' }}
      onMouseEnter={() => setOver(i)} onMouseLeave={() => setOver((o) => (o === i ? null : o))}
      onMouseDown={press} data-vector-region={i} />
  ))
}

/* VARIABLE WIDTH (plan 58 W5.3), the overlay's part: with the tool, drag out from the stroke to set its width at that
   place (the width is twice the pointer's distance from the line). A width point shows a dot on the line and one on
   each edge: drag an edge dot to change the width, the middle dot to slide the point along the path, Alt-click any of
   them to remove the point. Each gesture is one undo entry. Drawn inside the overlay's layer-local group. */
const DOT = 7 /* screen px */

function WidthLayer({ engine, layer, zoom, local, updateLayer, beginTransaction, commitTransaction }) {
  const { segCount, widthAtPlace } = engine
  const [drag, setDrag] = useState(null) /* { index, mode: 'width' | 'slide' } into the widths list */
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
  /* a press on the stroke: a new point there, then the drag sets its width */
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
  const r = DOT / 2 / zoom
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
              <circle key={sgn} cx={c.x + sgn * nx * h} cy={c.y + sgn * ny * h} r={r} fill="white" stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke"
                style={{ pointerEvents: 'auto', cursor: 'ew-resize' }} onMouseDown={onDot(i, 'width')} data-vector-width-edge={i} />
            ))}
            <circle cx={c.x} cy={c.y} r={r} fill={accent} stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke"
              style={{ pointerEvents: 'auto', cursor: 'move' }} onMouseDown={onDot(i, 'slide')} data-vector-width-mid={i} />
          </g>
        )
      })}
    </>
  )
}

/* ── the one-node editor (no engine): KOL's since 2026-09-03, unchanged ── */

const ANCHOR = 10  /* virtual px */
const KNOB   = 5    /* virtual px radius */

function NodeEdit({
  layer, viewW, viewH, toVirtual,
  updateLayer, beginTransaction, commitTransaction, onExit,
}) {
  const [selNode, setSelNode] = useState(null)
  const [drag, setDrag]       = useState(null) /* { type:'anchor'|'in'|'out', index } */
  const movedRef              = useRef(false)  /* did this drag actually move? */

  /* Chrome renders in virtual px inside the zoomed transform — divide by
   * zoom so anchors/knobs stay screen-constant instead of vanishing at 25%
   * and ballooning at 400%. */
  const zoom   = useContext(CanvasZoomContext)
  const anchor = ANCHOR / zoom
  const knob   = KNOB / zoom

  /* Latest layer geometry for the window drag listeners (which close over a
   * render snapshot otherwise). */
  const nodesRef = useRef(layer.nodes)
  const holesRef = useRef(layer.holes)
  const posRef   = useRef({ x: layer.x, y: layer.y })
  nodesRef.current = layer.nodes
  holesRef.current = layer.holes
  posRef.current   = { x: layer.x, y: layer.y }

  const nodes = layer.nodes ?? []

  useEffect(() => {
    if (!drag) return
    const onMove = (e) => {
      movedRef.current = true
      const { vx, vy } = toVirtual(e.clientX, e.clientY)
      const lx = vx - posRef.current.x
      const ly = vy - posRef.current.y
      const cur = nodesRef.current
      const next = cur.map((n, i) => {
        if (i !== drag.index) return n
        if (drag.type === 'anchor') {
          const dx = lx - n.x
          const dy = ly - n.y
          return {
            x: lx, y: ly,
            in:  n.in  ? { x: n.in.x  + dx, y: n.in.y  + dy } : null,
            out: n.out ? { x: n.out.x + dx, y: n.out.y + dy } : null,
          }
        }
        /* extract — pull symmetric handles out of a corner anchor (the anchor
         * itself stays put). Gives endpoints / corners bezier handles. */
        if (drag.type === 'extract') {
          return { ...n, out: { x: lx, y: ly }, in: { x: 2 * n.x - lx, y: 2 * n.y - ly } }
        }
        /* handle drag — set the dragged side; mirror the other around the
         * anchor unless Alt breaks the tangent. */
        const mirror = { x: 2 * n.x - lx, y: 2 * n.y - ly }
        if (drag.type === 'out') {
          return { ...n, out: { x: lx, y: ly }, in: e.altKey ? n.in : mirror }
        }
        return { ...n, in: { x: lx, y: ly }, out: e.altKey ? n.out : mirror }
      })
      updateLayer(layer.id, { nodes: next })
    }
    const onUp = () => {
      /* Only renormalize if the drag actually moved — a bare click (select)
       * must not write, or the commit's reference-diff sees a "change" and
       * pushes a junk undo entry. */
      if (movedRef.current) {
        const norm = normalizePathRings(nodesRef.current, holesRef.current)
        updateLayer(layer.id, {
          nodes: norm.nodes, holes: norm.holes,
          x: posRef.current.x + norm.dx,
          y: posRef.current.y + norm.dy,
          w: norm.w, h: norm.h,
        })
      } else if (drag.type === 'anchor' && drag.index === 0 && !layer.closed && nodesRef.current.length >= 2) {
        /* Plain click on the FIRST anchor of an open path closes it — the
         * same gesture that closes a draft under the pen tool (≥2 nodes,
         * matching the pen's close threshold). A real write, so the open
         * transaction commits it as one history entry. */
        updateLayer(layer.id, { closed: true })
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
  }, [drag, layer.id, layer.closed, toVirtual, updateLayer, commitTransaction])

  /* Delete removes the selected node; Escape exits. Capture phase so we beat
   * the compose-level delete-layer / deselect handlers. */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault(); e.stopPropagation()
        onExit()
        return
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selNode != null) {
        e.preventDefault(); e.stopPropagation()
        const cur = nodesRef.current
        if (cur.length <= 2) return  /* keep a drawable minimum */
        const kept = cur.filter((_, i) => i !== selNode)
        const norm = normalizePathRings(kept, holesRef.current)
        beginTransaction()
        updateLayer(layer.id, {
          nodes: norm.nodes, holes: norm.holes,
          x: posRef.current.x + norm.dx,
          y: posRef.current.y + norm.dy,
          w: norm.w, h: norm.h,
        })
        commitTransaction()
        setSelNode(null)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [selNode, layer.id, updateLayer, beginTransaction, commitTransaction, onExit])

  const startDrag = (type, index) => (e) => {
    e.preventDefault(); e.stopPropagation()
    setSelNode(index)
    movedRef.current = false
    beginTransaction()
    /* Alt-drag on an anchor extracts fresh handles instead of moving it. */
    const t = type === 'anchor' && e.altKey ? 'extract' : type
    setDrag({ type: t, index })
  }

  /* Renormalize + write a node-list change as ONE history entry. */
  const commitNodes = (nextNodes) => {
    const norm = normalizePathRings(nextNodes, holesRef.current)
    beginTransaction()
    updateLayer(layer.id, {
      nodes: norm.nodes, holes: norm.holes,
      x: posRef.current.x + norm.dx,
      y: posRef.current.y + norm.dy,
      w: norm.w, h: norm.h,
    })
    commitTransaction()
  }

  /* Double-click a segment → insert an anchor at the clicked curve point
   * via de Casteljau split (shape-preserving: the new node takes the split
   * handles, neighbors' handles trim to the half-curves). Straight segments
   * insert a handle-less corner node. */
  const onSegmentDoubleClick = (e) => {
    e.preventDefault(); e.stopPropagation()
    const { vx, vy } = toVirtual(e.clientX, e.clientY)
    const lx = vx - posRef.current.x
    const ly = vy - posRef.current.y
    const cur = nodesRef.current
    const segCount = cur.length - 1 + (layer.closed ? 1 : 0)
    let best = null
    for (let i = 0; i < segCount; i++) {
      const hit = nearestSegmentT(cur[i], cur[(i + 1) % cur.length], lx, ly)
      if (!best || hit.dist < best.dist) best = { index: i, ...hit }
    }
    if (!best) return
    const { a, mid, b } = splitSegment(cur[best.index], cur[(best.index + 1) % cur.length], best.t)
    const next = [...cur]
    next[best.index] = a
    next[(best.index + 1) % cur.length] = b
    next.splice(best.index + 1, 0, mid)
    commitNodes(next)
    setSelNode(best.index + 1)
  }

  /* Double-click an anchor → corner ↔ smooth. Corner drops both handles;
   * smooth derives mirrored handles from the neighbor chord (~1/3 of each
   * adjacent segment — same tangent model the mirror-by-default handle drag
   * maintains). Anchors never move, so bounds are untouched (anchor-only). */
  const onAnchorDoubleClick = (i) => (e) => {
    e.preventDefault(); e.stopPropagation()
    const cur = nodesRef.current
    const n = cur[i]
    const toggled = (n.in || n.out)
      ? { ...n, in: null, out: null }
      : smoothNode(cur, i, !!layer.closed)
    if (toggled === n) return
    beginTransaction()
    updateLayer(layer.id, { nodes: cur.map((m, j) => (j === i ? toggled : m)) })
    commitTransaction()
  }

  const accent = 'var(--kol-accent-primary)'

  return (
    <svg
      width="100%" height="100%"
      viewBox={`0 0 ${viewW} ${viewH}`}
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, zIndex: 120, pointerEvents: 'none' }}
    >
      <g transform={`translate(${layer.x} ${layer.y})`}>
        {/* invisible fat stroke = segment hit area (~12 screen px, on par
          * with the anchor hit size). Rendered first so anchors/knobs win
          * overlapping hits; mousedown swallowed so the stage router doesn't
          * treat the click as empty-stage (deselect). */}
        <path
          d={pathD(nodes, !!layer.closed)}
          fill="none"
          stroke="transparent"
          strokeWidth={12 / zoom}
          style={{ pointerEvents: 'stroke' }}
          onMouseDown={(e) => { e.preventDefault(); e.stopPropagation() }}
          onDoubleClick={onSegmentDoubleClick}
        />
        {/* handle leashes + knobs */}
        {nodes.map((n, i) => (
          <g key={`h${i}`}>
            {n.in && (
              <>
                <line x1={n.x} y1={n.y} x2={n.in.x} y2={n.in.y}
                  stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.7} />
                <circle cx={n.in.x} cy={n.in.y} r={knob} fill="white" stroke={accent}
                  strokeWidth={1} vectorEffect="non-scaling-stroke"
                  style={{ pointerEvents: 'auto', cursor: 'move' }}
                  onMouseDown={startDrag('in', i)} />
              </>
            )}
            {n.out && (
              <>
                <line x1={n.x} y1={n.y} x2={n.out.x} y2={n.out.y}
                  stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.7} />
                <circle cx={n.out.x} cy={n.out.y} r={knob} fill="white" stroke={accent}
                  strokeWidth={1} vectorEffect="non-scaling-stroke"
                  style={{ pointerEvents: 'auto', cursor: 'move' }}
                  onMouseDown={startDrag('out', i)} />
              </>
            )}
          </g>
        ))}
        {/* anchors */}
        {nodes.map((n, i) => (
          <rect key={`a${i}`}
            x={n.x - anchor / 2} y={n.y - anchor / 2}
            width={anchor} height={anchor}
            fill={i === selNode ? accent : 'white'}
            stroke={accent} strokeWidth={1} vectorEffect="non-scaling-stroke"
            style={{ pointerEvents: 'auto', cursor: 'move' }}
            onMouseDown={startDrag('anchor', i)}
            onDoubleClick={onAnchorDoubleClick(i)} />
        ))}
      </g>
    </svg>
  )
}
