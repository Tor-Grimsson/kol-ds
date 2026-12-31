/**
 * pathMath: bezier path geometry: the `d` string, bounds, normalisation,
 * scale/rotate, nearest-point-on-segment, split and smooth.
 *
 * Lifted verbatim from kol-fxr's engine (`compose/path-math.js`,
 * `editor-panels-the-held-specs` B2, 2026-09-03) because `PathNodeOverlay`
 * needs five of these and a second copy of pure geometry is a drift waiting
 * to happen. It lives in `src/hooks` for the reason `glyphLadders.js` and
 * `colorMath.js` do: the taxonomy's one non-component folder, and
 * `@kolkrabbi/design-editor`'s own `path-math.js` is now a re-export of this
 * file, so the engine and the overlay compute the same curve.
 *
 * Brought up to kol-fxr's copy (`compose/vector/pathMath.js`, plan 58 and 59) on 2026-12-09 for the vector
 * tool (PathNodeOverlayVectorTool): the drawn curve's bounds, closed-aware rings, a node's other fields kept
 * (its handle `mode`, its corner `radius`) and the corner radius drawn in `pathD`; with `pointOnSegment`,
 * `nearestSegment` and `pointInPolygon`. The tool's cut, erase and bend stay fxr's and arrive in its `engine`.
 */
/**
 * path-math: pure geometry for the vector `path` layer type.
 *
 * A path node: `{ x, y, in, out }` where `x,y` is the anchor and `in`/`out`
 * are the incoming/outgoing cubic-bezier control points (absolute, same
 * coord space as the anchor) or `null` for a corner (control collapses to
 * the anchor → that side renders as a straight segment).
 *
 * Node coords are LOCAL to the layer's `{x, y}` translation. Keeping them
 * layer-local means a whole-path move is just an `{x, y}` update: the same
 * gesture every other positioned layer already uses, with no per-node math.
 */

export function pathD(nodes, closed = false) {
  if (!nodes || nodes.length === 0) return ''
  if (nodes.length === 1) return `M ${nodes[0].x} ${nodes[0].y}`
  const n = nodes.length
  const round = nodes.map((p, i) => cornerArc(closed || (i > 0 && i < n - 1) ? nodes[(i - 1 + n) % n] : null, p, closed || (i > 0 && i < n - 1) ? nodes[(i + 1) % n] : null))
  const from = (i) => round[i]?.p2 ?? nodes[i]
  const to = (i) => round[i]?.p1 ?? nodes[i]
  const seg = (i, j) => {
    const p = nodes[i], c = nodes[j]
    const a = from(i), b = to(j)
    let c1 = p.out ?? p, c2 = c.in ?? c
    if (!p.out && !c.in) { c1 = a; c2 = b }
    else if (round[i] || round[j]) [, c1, c2] = subCubic([p, c1, c2, c], round[i]?.t2 ?? 0, round[j]?.t1 ?? 1)
    const arc = round[j] ? ` A ${round[j].r} ${round[j].r} 0 0 ${round[j].sweep} ${round[j].p2.x} ${round[j].p2.y}` : ''
    return `C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${b.x} ${b.y}${arc}`
  }
  let d = `M ${from(0).x} ${from(0).y}`
  for (let i = 1; i < n; i++) d += ` ${seg(i - 1, i)}`
  if (closed) d += ` ${seg(n - 1, 0)} Z`
  return d
}

export function cornerArc(a, p, b) {
  const r0 = Number(p?.radius) || 0
  if (r0 <= 0 || !a || !b) return null
  if (p.in || p.out || a.out || b.in) return curveFillet(a, p, b, r0)
  const l1 = Math.hypot(a.x - p.x, a.y - p.y), l2 = Math.hypot(b.x - p.x, b.y - p.y)
  if (!l1 || !l2) return null
  const u1 = { x: (a.x - p.x) / l1, y: (a.y - p.y) / l1 }, u2 = { x: (b.x - p.x) / l2, y: (b.y - p.y) / l2 }
  const th = Math.acos(Math.max(-1, Math.min(1, u1.x * u2.x + u1.y * u2.y)))
  if (th < 1e-3 || th > Math.PI - 1e-3) return null
  const t = Math.min(r0 / Math.tan(th / 2), l1 / 2, l2 / 2)
  const r = t * Math.tan(th / 2)
  const cross = (p.x - a.x) * (b.y - p.y) - (p.y - a.y) * (b.x - p.x)
  return { r, sweep: cross > 0 ? 1 : 0, p1: { x: p.x + u1.x * t, y: p.y + u1.y * t }, p2: { x: p.x + u2.x * t, y: p.y + u2.y * t } }
}

const bez = (P, t) => { const u = 1 - t; return { x: u * u * u * P[0].x + 3 * u * u * t * P[1].x + 3 * u * t * t * P[2].x + t * t * t * P[3].x, y: u * u * u * P[0].y + 3 * u * u * t * P[1].y + 3 * u * t * t * P[2].y + t * t * t * P[3].y } }
const bezD = (P, t) => { const u = 1 - t, k = (c) => 3 * u * u * (P[1][c] - P[0][c]) + 6 * u * t * (P[2][c] - P[1][c]) + 3 * t * t * (P[3][c] - P[2][c]); return { x: k('x'), y: k('y') } }
const lerpP = (p, q, t) => ({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t })
export function subCubic(P, t0, t1) {
  const split = (Q, t) => { const a = lerpP(Q[0], Q[1], t), b = lerpP(Q[1], Q[2], t), c = lerpP(Q[2], Q[3], t), d = lerpP(a, b, t), e = lerpP(b, c, t), m = lerpP(d, e, t); return [[Q[0], a, d, m], [m, e, c, Q[3]]] }
  const left = t1 < 1 ? split(P, t1)[0] : P
  return t0 > 0 ? split(left, t0 / t1)[1] : left
}
const firstDir = (vs) => { for (const v of vs) { const l = Math.hypot(v.x, v.y); if (l > 1e-9) return { x: v.x / l, y: v.y / l } } return null }

function curveFillet(a, p, b, r0) {
  const side = (s, c1, c2, e) => (c1 || c2 ? [s, c1 ?? s, c2 ?? e, e] : [s, lerpP(s, e, 1 / 3), lerpP(s, e, 2 / 3), e])
  const A = side(a, a.out, p.in, p), B = side(p, p.out, b.in, b)
  const tA = firstDir([{ x: A[3].x - A[2].x, y: A[3].y - A[2].y }, { x: A[3].x - A[1].x, y: A[3].y - A[1].y }, { x: A[3].x - A[0].x, y: A[3].y - A[0].y }])
  const tB = firstDir([{ x: B[1].x - B[0].x, y: B[1].y - B[0].y }, { x: B[2].x - B[0].x, y: B[2].y - B[0].y }, { x: B[3].x - B[0].x, y: B[3].y - B[0].y }])
  if (!tA || !tB) return null
  const th = Math.acos(Math.max(-1, Math.min(1, -(tA.x * tB.x + tA.y * tB.y))))
  if (th < 1e-3 || th > Math.PI - 1e-3) return null
  const cross = tA.x * tB.y - tA.y * tB.x, sg = cross > 0 ? 1 : -1
  const lenOf = (P) => { let s = 0, q = P[0]; for (let i = 1; i <= 16; i++) { const n = bez(P, i / 16); s += Math.hypot(n.x - q.x, n.y - q.y); q = n } return s || 1 }
  const la = lenOf(A), lb = lenOf(B)
  const centre = (P, t, r) => { const q = bez(P, t), d = bezD(P, t), l = Math.hypot(d.x, d.y) || 1; return { x: q.x - (sg * r * d.y) / l, y: q.y + (sg * r * d.x) / l } }
  const solve = (r) => {
    const g = r / Math.tan(th / 2)
    let t1 = Math.min(0.999, Math.max(0.5, 1 - g / la)), t2 = Math.max(0.001, Math.min(0.5, g / lb))
    for (let k = 0; k < 40; k++) {
      const F = (u, v) => { const c1 = centre(A, u, r), c2 = centre(B, v, r); return { x: c1.x - c2.x, y: c1.y - c2.y } }
      const f = F(t1, t2)
      if (Math.hypot(f.x, f.y) < 1e-7) break
      const h = 1e-6, f1 = F(t1 - h, t2), f2 = F(t1, t2 + h)
      const j11 = (f.x - f1.x) / h, j21 = (f.y - f1.y) / h, j12 = (f2.x - f.x) / h, j22 = (f2.y - f.y) / h
      const det = j11 * j22 - j12 * j21
      if (!det) return null
      t1 = Math.min(1, Math.max(0, t1 - (j22 * f.x - j12 * f.y) / det)); t2 = Math.min(1, Math.max(0, t2 - (-j21 * f.x + j11 * f.y) / det))
    }
    const f = (() => { const c1 = centre(A, t1, r), c2 = centre(B, t2, r); return Math.hypot(c1.x - c2.x, c1.y - c2.y) })()
    return f < 1e-4 && t1 >= 0.5 - 1e-9 && t2 <= 0.5 + 1e-9 && t1 < 1 && t2 > 0 ? { t1, t2 } : null
  }
  let r = r0, hit = solve(r)
  if (!hit) {
    let lo = 0, hi = r0
    for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2, s = solve(mid); if (s) { lo = mid; hit = s } else hi = mid }
    r = lo
  }
  if (!hit || r <= 0) return null
  return { r, sweep: cross > 0 ? 1 : 0, p1: bez(A, hit.t1), p2: bez(B, hit.t2), t1: hit.t1, t2: hit.t2 }
}

function segExtent(a, b, box) {
  const p1 = a.out ?? a, p2 = b.in ?? b
  const take = (x, y) => { if (x < box.minX) box.minX = x; if (x > box.maxX) box.maxX = x; if (y < box.minY) box.minY = y; if (y > box.maxY) box.maxY = y }
  take(a.x, a.y); take(b.x, b.y)
  if (!a.out && !b.in) return
  const at = (t, k) => { const u = 1 - t; return u * u * u * a[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * b[k] }
  for (const k of ['x', 'y']) {
    const qa = -a[k] + 3 * p1[k] - 3 * p2[k] + b[k], qb = 2 * (a[k] - 2 * p1[k] + p2[k]), qc = p1[k] - a[k]
    const roots = []
    if (Math.abs(qa) < 1e-9) { if (Math.abs(qb) > 1e-9) roots.push(-qc / qb) }
    else { const disc = qb * qb - 4 * qa * qc; if (disc >= 0) { const r = Math.sqrt(disc); roots.push((-qb + r) / (2 * qa), (-qb - r) / (2 * qa)) } }
    for (const t of roots) if (t > 0 && t < 1) { const v = at(t, k); if (k === 'x') take(v, k === 'x' ? at(t, 'y') : 0); else take(at(t, 'x'), v) }
  }
}

export function pathBounds(nodes, closed = false) {
  if (!nodes || nodes.length === 0) return { minX: 0, minY: 0, w: 1, h: 1 }
  const box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  if (nodes.length === 1) segExtent(nodes[0], nodes[0], box)
  for (let i = 1; i < nodes.length; i++) segExtent(nodes[i - 1], nodes[i], box)
  if (closed && nodes.length > 1) segExtent(nodes[nodes.length - 1], nodes[0], box)
  return { minX: box.minX, minY: box.minY, w: Math.max(1, box.maxX - box.minX), h: Math.max(1, box.maxY - box.minY) }
}

export function shiftNode(n, dx, dy) {
  return {
    ...n,
    x: n.x + dx,
    y: n.y + dy,
    in:  n.in  ? { x: n.in.x  + dx, y: n.in.y  + dy } : null,
    out: n.out ? { x: n.out.x + dx, y: n.out.y + dy } : null,
  }
}

export function normalizePath(nodes, closed = false) {
  const { minX, minY, w, h } = pathBounds(nodes, closed)
  return {
    nodes: nodes.map((n) => shiftNode(n, -minX, -minY)),
    dx: minX,
    dy: minY,
    w,
    h,
  }
}

export function scalePathNodes(nodes, sx, sy) {
  const s = (p) => (p ? { x: p.x * sx, y: p.y * sy } : null)
  return nodes.map((n) => ({ ...n, x: n.x * sx, y: n.y * sy, in: s(n.in), out: s(n.out) }))
}

export function normalizePathRings(nodes, holes, closed = false) {
  const boxes = [pathBounds(nodes, closed), ...(holes ?? []).map((ring) => pathBounds(ring, true))]
  if (!nodes?.length) return { nodes, holes: holes ?? null, dx: 0, dy: 0, w: 1, h: 1 }
  const minX = Math.min(...boxes.map((b) => b.minX)), minY = Math.min(...boxes.map((b) => b.minY))
  const maxX = Math.max(...boxes.map((b) => b.minX + b.w)), maxY = Math.max(...boxes.map((b) => b.minY + b.h))
  return {
    nodes: nodes.map((n) => shiftNode(n, -minX, -minY)),
    holes: holes?.length ? holes.map((ring) => ring.map((n) => shiftNode(n, -minX, -minY))) : null,
    dx: minX,
    dy: minY,
    w: Math.max(1, maxX - minX),
    h: Math.max(1, maxY - minY),
  }
}

export function rotatePathNodes(nodes, deg, cx, cy) {
  const rad = (deg * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  const r = (p) => (p ? {
    x: cx + (p.x - cx) * cos - (p.y - cy) * sin,
    y: cy + (p.x - cx) * sin + (p.y - cy) * cos,
  } : null)
  return nodes.map((n) => ({ ...n, ...r(n), in: r(n.in), out: r(n.out) }))
}

export function dist(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by)
}

function segPoint(a, b, t) {
  const p1 = a.out ?? a
  const p2 = b.in ?? b
  const u = 1 - t
  return {
    x: u * u * u * a.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * b.x,
    y: u * u * u * a.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * b.y,
  }
}

export function nearestSegmentT(a, b, px, py) {
  let bestT = 0
  let bestD = Infinity
  const scan = (from, to, steps) => {
    for (let i = 0; i <= steps; i++) {
      const t = from + ((to - from) * i) / steps
      const p = segPoint(a, b, t)
      const d = (p.x - px) ** 2 + (p.y - py) ** 2
      if (d < bestD) { bestD = d; bestT = t }
    }
  }
  scan(0, 1, 32)
  scan(Math.max(0, bestT - 1 / 32), Math.min(1, bestT + 1 / 32), 16)
  return { t: bestT, dist: Math.sqrt(bestD) }
}

export function splitSegment(a, b, t) {
  if (!a.out && !b.in) {
    return {
      a, b,
      mid: { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, in: null, out: null },
    }
  }
  const p1 = a.out ?? a
  const p2 = b.in ?? b
  const lerp = (p, q) => ({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t })
  const q0 = lerp(a, p1)
  const q1 = lerp(p1, p2)
  const q2 = lerp(p2, b)
  const r0 = lerp(q0, q1)
  const r1 = lerp(q1, q2)
  const s  = lerp(r0, r1)
  return {
    a:   { ...a, out: a.out ? q0 : null },
    mid: { x: s.x, y: s.y, in: r0, out: r1 },
    b:   { ...b, in: b.in ? q2 : null },
  }
}

export function smoothNode(nodes, i, closed) {
  const n = nodes[i]
  const len = nodes.length
  const prev = (closed || i > 0)       ? nodes[(i - 1 + len) % len] : null
  const next = (closed || i < len - 1) ? nodes[(i + 1) % len]       : null
  if (!prev && !next) return n
  const dPrev = prev ? dist(n.x, n.y, prev.x, prev.y) : 0
  const dNext = next ? dist(n.x, n.y, next.x, next.y) : 0
  let tx = (next ?? n).x - (prev ?? n).x
  let ty = (next ?? n).y - (prev ?? n).y
  const tl = Math.hypot(tx, ty) || 1
  tx /= tl
  ty /= tl
  return {
    ...n,
    in:  prev ? { x: n.x - tx * (dPrev / 3), y: n.y - ty * (dPrev / 3) } : null,
    out: next ? { x: n.x + tx * (dNext / 3), y: n.y + ty * (dNext / 3) } : null,
  }
}

const HANDLE_MODES = ['none', 'angle', 'mirror']

/** What a node's handles do to each other: `none`, `angle` or `mirror`, its `mode`, unset for `mirror`. */
export const modeOf = (n) => (HANDLE_MODES.includes(n?.mode) ? n.mode : 'mirror')

/** The handle across from `side` (`in` or `out`) once that one stands at `x`, `y`. */
export function otherHandle(n, side, x, y, mode = modeOf(n)) {
  const other = side === 'out' ? n.in : n.out
  if (mode === 'none') return other
  if (mode === 'mirror') return { x: 2 * n.x - x, y: 2 * n.y - y }
  const len = dist(x, y, n.x, n.y) || 1
  const keep = other ? dist(other.x, other.y, n.x, n.y) : len
  return { x: n.x - ((x - n.x) / len) * keep, y: n.y - ((y - n.y) / len) * keep }
}

/** The node in another mode, its handles brought into line with it. */
export function nodeMode(n, mode) {
  if (mode === 'none' || (!n.in && !n.out)) return { ...n, mode }
  return n.out ? { ...n, mode, in: otherHandle(n, 'out', n.out.x, n.out.y, mode) } : { ...n, mode, out: otherHandle(n, 'in', n.in.x, n.in.y, mode) }
}

export const pointOnSegment = (a, b, t) => segPoint(a, b, t)

export function pointInPolygon(x, y, poly) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j]
    if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside
  }
  return inside
}

export function nearestSegment(nodes, closed, px, py) {
  const count = nodes.length - 1 + (closed ? 1 : 0)
  let best = null
  for (let i = 0; i < count; i++) {
    const hit = nearestSegmentT(nodes[i], nodes[(i + 1) % nodes.length], px, py)
    if (!best || hit.dist < best.dist) best = { index: i, ...hit }
  }
  return best
}

if (import.meta.env?.DEV) {
  const sq = [
    { x: 10, y: 10, in: null, out: null },
    { x: 30, y: 10, in: null, out: null },
    { x: 30, y: 40, in: null, out: null },
  ]
  const b = pathBounds(sq)
  console.assert(b.minX === 10 && b.minY === 10 && b.w === 20 && b.h === 30, 'pathBounds')
  const n = normalizePath(sq)
  console.assert(n.dx === 10 && n.dy === 10 && n.nodes[0].x === 0 && n.nodes[0].y === 0, 'normalizePath origin')
  console.assert(pathD(sq).startsWith('M 10 10 C'), 'pathD corner→cubic')
  console.assert(pathD(sq, true).endsWith('Z'), 'pathD closed')
  const sp = splitSegment(sq[0], sq[1], 0.5)
  console.assert(sp.mid.x === 20 && sp.mid.y === 10 && sp.mid.in === null, 'splitSegment straight → corner mid')
  const sm = smoothNode(sq, 1, false)
  console.assert(sm.in && sm.out && sm.x === 30 && sm.y === 10, 'smoothNode handles, anchor fixed')
  const arc = [{ x: 0, y: 0, in: null, out: { x: 0, y: -60 } }, { x: 100, y: 0, in: { x: 100, y: -60 }, out: null }]
  const ab = pathBounds(arc)
  console.assert(Math.abs(ab.minY + 45) < 0.01 && Math.abs(ab.h - 45) < 0.01 && ab.w === 100, 'pathBounds takes the curve, not the anchors')
  console.assert(pointInPolygon(5, 5, [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 }]) && !pointInPolygon(15, 5, [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 }]), 'pointInPolygon')
}
