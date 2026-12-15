
export const SIM_W = 1000
const COLD = 0.02
const FRONT = 14
const GAIN = 0.5

export function densityFrom(canvas, cols = 160, invert = false) {
  const rows = Math.max(1, Math.round(cols * canvas.height / canvas.width))
  const c = document.createElement('canvas')
  c.width = cols; c.height = rows
  const g = c.getContext('2d', { willReadFrequently: true })
  g.filter = 'blur(1px)'
  g.drawImage(canvas, 0, 0, cols, rows)
  const d = g.getImageData(0, 0, cols, rows).data
  const out = new Float32Array(cols * rows)
  for (let i = 0; i < out.length; i++) {
    const j = i * 4
    const a = d[j + 3] / 255
    const lum = ((0.2126 * d[j] + 0.7152 * d[j + 1] + 0.0722 * d[j + 2]) / 255) * a + (1 - a)
    out[i] = invert ? lum : 1 - lum
  }
  return { cols, rows, data: out }
}

export function outline(density, level = 0.5) {
  const { cols, rows, data } = density, W = cols + 2, H = rows + 2
  const v = (i, j) => (i < 1 || j < 1 || i > cols || j > rows ? 0 : data[(j - 1) * cols + i - 1])
  const pt = new Map(), link = new Map()
  const at = (k) => {
    if (!pt.has(k)) {
      const c = k >> 1, i = c % W, j = (c - i) / W, a = v(i, j), b = k & 1 ? v(i, j + 1) : v(i + 1, j), t = (level - a) / (b - a)
      pt.set(k, k & 1 ? [i, j + t] : [i + t, j])
    }
    return k
  }
  const join = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) { if (!link.has(p)) link.set(p, []); link.get(p).push(at(q)) } }
  for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) {
    const tl = v(i, j) >= level, tr = v(i + 1, j) >= level, br = v(i + 1, j + 1) >= level, bl = v(i, j + 1) >= level
    const top = (j * W + i) * 2, bottom = ((j + 1) * W + i) * 2, left = top + 1, right = (j * W + i + 1) * 2 + 1
    const e = []
    if (tl !== tr) e.push(top)
    if (tr !== br) e.push(right)
    if (br !== bl) e.push(bottom)
    if (bl !== tl) e.push(left)
    if (e.length === 2) join(e[0], e[1])
    else if (e.length === 4) { if (tl) { join(top, left); join(right, bottom) } else { join(top, right); join(bottom, left) } }
  }
  let best = null, bestLen = 0
  const seen = new Set()
  for (const start of link.keys()) {
    if (seen.has(start)) continue
    const loop = []
    let prev = -1, cur = start, len = 0
    while (!seen.has(cur)) {
      seen.add(cur); loop.push(pt.get(cur))
      const nx = link.get(cur), nextK = nx[0] !== prev ? nx[0] : nx[1]
      prev = cur; cur = nextK
    }
    for (let k = 0; k < loop.length; k++) { const a = loop[k], b = loop[(k + 1) % loop.length]; len += Math.hypot(a[0] - b[0], a[1] - b[1]) }
    if (len > bestLen) { bestLen = len; best = loop }
  }
  return best && best.map(([i, j]) => [(i - 0.5) / cols, (j - 0.5) / rows])
}

export class Growth {
  constructor({ w = SIM_W, h = SIM_W, density = null, rand = Math.random, cap = 6000 }) {
    this.w = w; this.h = h
    this.density = density
    this.rand = rand
    this.cap = cap
    this.minGap = 5; this.maxGap = 22; this.contrast = 1.4; this.growth = 4; this.bleed = 0; this.settle = 0
    this.x = []; this.y = []; this.heat = []
    this.id = []; this.nid = 0
    this.hot = 0
    this.acc = 0; this.full = false
  }

  setParams({ minGap, maxGap, contrast, growth, cap, bleed, settle }) {
    if (minGap != null) this.minGap = minGap
    if (maxGap != null) this.maxGap = Math.max(maxGap, this.minGap + 0.5)
    if (contrast != null) this.contrast = contrast
    if (growth != null) this.growth = growth
    if (cap != null) this.cap = cap
    if (bleed != null) this.bleed = bleed
    if (settle != null) this.settle = settle
  }

  out(x, y) {
    return this.bleed > 0 && (x < 0 || y < 0 || x > this.w || y > this.h)
  }

  seed(cx, cy, r = 14) {
    if (cx && cx.points) return this.ring(cx.points, cx.inset)
    if (cx == null && this.density) {
      const { cols, rows, data } = this.density
      let sx = 0, sy = 0, sw = 0
      for (let i = 0; i < data.length; i++) { const v = data[i] * data[i]; sx += v * (i % cols); sy += v * Math.floor(i / cols); sw += v }
      if (sw > 0) { cx = (sx / sw + 0.5) / cols; cy = (sy / sw + 0.5) / rows }
    }
    cx = (cx ?? 0.5) * this.w; cy = (cy ?? 0.5) * this.h
    const n = 24
    this.x = []; this.y = []
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      this.x.push(cx + Math.cos(a) * r); this.y.push(cy + Math.sin(a) * r)
    }
    this.heat = new Array(n).fill(1); this.hot = n; this.acc = 0; this.full = false
    this.id = Array.from({ length: n }, (_, i) => i); this.nid = n
  }

  ring(points, inset = 0) {
    const unit = points.every(([px, py]) => Math.abs(px) <= 2 && Math.abs(py) <= 2)
    const P = points.map(([px, py]) => (unit ? [px * this.w, py * this.h] : [px, py]))
    const x = [], y = []
    let [ax, ay] = P[P.length - 1], due = 0
    for (const [bx, by] of P) {
      const len = Math.hypot(bx - ax, by - ay)
      let t = due
      while (t < len) {
        const px = ax + ((bx - ax) * t) / len, py = ay + ((by - ay) * t) / len
        x.push(px); y.push(py)
        t += Math.max(1, this.gap(px, py) * 0.5)
      }
      due = t - len; ax = bx; ay = by
    }
    const n = x.length
    if (n < 3) return this.seed()
    if (inset) {
      let A = 0
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; A += x[i] * y[j] - x[j] * y[i] }
      const sx = x.slice(), sy = y.slice(), s = Math.sign(A) * inset
      for (let i = 0; i < n; i++) {
        const p = (i - 1 + n) % n, q = (i + 1) % n, tx = sx[q] - sx[p], ty = sy[q] - sy[p], l = Math.hypot(tx, ty) || 1
        x[i] = sx[i] - (ty / l) * s; y[i] = sy[i] + (tx / l) * s
      }
    }
    this.x = x; this.y = y
    this.heat = new Array(n).fill(1); this.hot = n; this.acc = 0; this.full = false
    this.id = Array.from({ length: n }, (_, i) => i); this.nid = n
  }

  dens(x, y) {
    const D = this.density
    if (!D) return 0.5
    const c = Math.min(D.cols - 1, Math.max(0, Math.floor((x / this.w) * D.cols)))
    const r = Math.min(D.rows - 1, Math.max(0, Math.floor((y / this.h) * D.rows)))
    return D.data[r * D.cols + c]
  }

  gap(x, y) {
    const d = Math.pow(Math.min(1, Math.max(0, this.dens(x, y))), 1 / this.contrast)
    return this.maxGap + (this.minGap - this.maxGap) * d
  }

  step() {
    const { x, y, w, h } = this
    let n = x.length
    if (n < 3) return
    const R = this.maxGap, b = this.bleed
    const S = this.settle, K = S > 0 ? 1 - 1 / S : 1
    const heat = S > 0 ? (this.heat.length === n ? this.heat : (this.heat = new Array(n).fill(1))) : null
    const cols = Math.ceil((w + 2 * b) / R) + 1, rows = Math.ceil((h + 2 * b) / R) + 1
    const head = new Int32Array(cols * rows).fill(-1)
    const next = new Int32Array(n)
    const cell = (px, py) => Math.min(rows - 1, Math.max(0, Math.floor((py + b) / R))) * cols + Math.min(cols - 1, Math.max(0, Math.floor((px + b) / R)))
    const live = new Uint8Array(n)
    for (let i = 0; i < n; i++) live[i] = this.out(x[i], y[i]) || (heat && heat[i] <= COLD) ? 0 : 1
    for (let i = 0; i < n; i++) { const c = cell(x[i], y[i]); next[i] = head[c]; head[c] = i }
    const gaps = new Float32Array(n)
    for (let i = 0; i < n; i++) gaps[i] = this.gap(x[i], y[i])
    const fx = new Float32Array(n), fy = new Float32Array(n)
    const wake = heat ? new Float32Array(n) : null
    const crowd = heat ? new Uint8Array(n) : null
    for (let i = 0; i < n; i++) {
      if (!live[i]) continue
      const ip = (i - 1 + n) % n, inx = (i + 1) % n
      fx[i] += ((x[ip] + x[inx]) / 2 - x[i]) * 0.35
      fy[i] += ((y[ip] + y[inx]) / 2 - y[i]) * 0.35
      const gi = gaps[i]
      const cx = Math.floor((x[i] + b) / R), cy = Math.floor((y[i] + b) / R)
      for (let oy = -1; oy <= 1; oy++) {
        const ry = cy + oy
        if (ry < 0 || ry >= rows) continue
        for (let ox = -1; ox <= 1; ox++) {
          const rx = cx + ox
          if (rx < 0 || rx >= cols) continue
          for (let j = head[ry * cols + rx]; j !== -1; j = next[j]) {
            if (j === i || j === ip || j === inx) continue
            const dx = x[i] - x[j], dy = y[i] - y[j]
            const g = (gi + gaps[j]) / 2
            const d2 = dx * dx + dy * dy
            if (crowd && d2 < 2.25 * g * g && crowd[i] < 255) crowd[i]++
            if (d2 >= g * g || d2 === 0) continue
            const d = Math.sqrt(d2)
            const push = ((g - d) / g) * 0.5
            fx[i] += (dx / d) * push * g * 0.5
            fy[i] += (dy / d) * push * g * 0.5
            if (wake) { const v = Math.min(heat[i] - 0.15, heat[i] * ((g - d) / g - 0.2) / 0.8); if (v > 0.1 && v > wake[j]) wake[j] = v }
          }
        }
      }
    }
    const m = b > 0 ? -b : 2
    for (let i = 0; i < n; i++) {
      if (!live[i]) continue
      const lim = gaps[i] * 0.25, k = heat ? Math.min(1, heat[i] * 4) * GAIN : 1
      const mx = Math.max(-lim, Math.min(lim, fx[i])) * k, my = Math.max(-lim, Math.min(lim, fy[i])) * k
      x[i] = Math.min(w - m, Math.max(m, x[i] + mx))
      y[i] = Math.min(h - m, Math.max(m, y[i] + my))
      if (heat) { const v = Math.min(1, Math.hypot(mx, my) / (0.1 * gaps[i])); if (v > wake[i]) wake[i] = v }
    }
    if (heat) for (let i = 0; i < n; i++) { const v = heat[i] * K; heat[i] = wake[i] > v ? wake[i] : v }
    const nx = [], ny = [], nh = [], ni = [], nc = []
    const id = heat ? (this.id.length === n ? this.id : (this.id = Array.from({ length: n }, () => this.nid++))) : null
    let budget = this.cap - n
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const g = this.gap(x[i], y[i])
      const dx = x[j] - x[i], dy = y[j] - y[i]
      const len = Math.hypot(dx, dy)
      if (!live[i] || !live[j]) { nx.push(x[i]); ny.push(y[i]); if (heat) { nh.push(heat[i]); ni.push(id[i]); nc.push(255) } continue }
      if (len < g * 0.2 && n > 8 && (!heat || Math.hypot(x[j] - x[(i - 1 + n) % n], y[j] - y[(i - 1 + n) % n]) < g * 0.45)) continue
      nx.push(x[i]); ny.push(y[i]); if (heat) { nh.push(heat[i]); ni.push(id[i]); nc.push(crowd[i]) }
      if (len > g * 0.5 && budget > 0) { nx.push(x[i] + dx / 2); ny.push(y[i] + dy / 2); if (heat) { nh.push(Math.max(heat[i], heat[j])); ni.push(this.nid++); nc.push(crowd[i]) } budget-- }
    }
    if (!heat) {
      for (let k = 0; k < this.growth && nx.length < this.cap; k++) {
        const i = Math.floor(this.rand() * nx.length), j = (i + 1) % nx.length
        if (this.out(nx[i], ny[i]) || this.out(nx[j], ny[j])) continue
        const dx = nx[j] - nx[i], dy = ny[j] - ny[i]
        const s = (this.rand() - 0.5) * 0.6
        nx.splice(i + 1, 0, nx[i] + dx / 2 - dy * s)
        ny.splice(i + 1, 0, ny[i] + dy / 2 + dx * s)
      }
      this.x = nx; this.y = ny
      return
    }
    if (nx.length >= this.cap) this.full = true
    if (!this.full) {
      const p = this.growth / 100, kick = 0.15 * this.minGap
      const front = []; let open = 0
      for (let i = 0; i < nx.length; i++) {
        const j = (i + 1) % nx.length
        if (nh[i] > COLD && nh[j] > COLD && nc[i] < FRONT && nc[j] < FRONT && !this.out(nx[i], ny[i]) && !this.out(nx[j], ny[j])) { open++; if (this.rand() < p) front.push(i) }
      }
      if (open === 0 && nx.length > 200) this.full = true
      for (let q = front.length - 1; q >= 0 && nx.length < this.cap; q--) {
        const i = front[q], j = (i + 1) % nx.length
        const dx = nx[j] - nx[i], dy = ny[j] - ny[i]
        let s = (this.rand() - 0.5) * 0.6
        const len = Math.hypot(dx, dy) || 1
        if (Math.abs(s) * len > kick) s = Math.sign(s) * kick / len
        nx.splice(i + 1, 0, nx[i] + dx / 2 - dy * s)
        ny.splice(i + 1, 0, ny[i] + dy / 2 + dx * s)
        nh.splice(i + 1, 0, 1); nh[i] = 1; nh[(i + 2) % nh.length] = 1; ni.splice(i + 1, 0, this.nid++); nc.splice(i + 1, 0, nc[i])
      }
    }
    let hot = 0
    for (let i = 0; i < nh.length; i++) if (nh[i] > COLD) hot++
    this.x = nx; this.y = ny; this.heat = nh; this.hot = hot; this.id = ni
  }

  poke(px, py, down = false, amount = 1) {
    if (!amount) return
    const { x, y, w, h } = this, s = Math.min(w, h), m = this.bleed > 0 ? -this.bleed : 2
    const heat = this.settle > 0 && this.heat.length === x.length ? this.heat : null
    const reach = s * (heat && !down ? 0.24 : 0.08) * (down ? 3 : 1), r2 = reach * reach
    let strength = Math.min(s * 0.03, s * 0.006 * amount * (down ? 6 : 1))
    if (heat) strength = Math.min(strength, (down ? 0.45 : 0.3) * this.minGap)
    let hot = this.hot
    for (let i = 0; i < x.length; i++) {
      const dx = x[i] - px, dy = y[i] - py, d2 = dx * dx + dy * dy
      if (d2 >= r2 || d2 < 1e-6 || this.out(x[i], y[i])) continue
      const d = Math.sqrt(d2), q = 1 - d2 / r2, fall = heat ? q * q : 1 - d / reach, f = fall * strength
      x[i] = Math.min(w - m, Math.max(m, x[i] + (dx / d) * f))
      y[i] = Math.min(h - m, Math.max(m, y[i] + (dy / d) * f))
      if (heat) { const v = fall; if (v > heat[i]) { if (heat[i] <= COLD && v > COLD) hot++; heat[i] = v } }
    }
    this.hot = hot
  }

  draw(ctx, fw, fh, { ink = '#111', paper = null, width = 1.2, wave = null } = {}) {
    if (paper) { ctx.fillStyle = paper; ctx.fillRect(0, 0, fw, fh) }
    let { x, y } = this
    const n = x.length
    if (wave && n) {
      const { a, k, p } = wave, wx = new Float32Array(n), wy = new Float32Array(n)
      for (let i = 0; i < n; i++) { wx[i] = x[i] + a * Math.sin(k * y[i] + p); wy[i] = y[i] + a * Math.sin(k * x[i] + p * 1.3 + 1) }
      x = wx; y = wy
    }
    if (n < 3) return
    const sx = fw / this.w, sy = fh / this.h
    ctx.beginPath()
    const mx = (i) => ((x[i] + x[(i + 1) % n]) / 2) * sx, my = (i) => ((y[i] + y[(i + 1) % n]) / 2) * sy
    ctx.moveTo(mx(n - 1), my(n - 1))
    for (let i = 0; i < n; i++) ctx.quadraticCurveTo(x[i] * sx, y[i] * sy, mx(i), my(i))
    ctx.closePath()
    ctx.strokeStyle = ink
    ctx.lineWidth = width
    ctx.lineJoin = 'round'
    ctx.stroke()
  }

  pathD(fw, fh) {
    const { x, y } = this
    const n = x.length
    if (n < 3) return ''
    const sx = fw / this.w, sy = fh / this.h, f = (v) => v.toFixed(2)
    const mx = (i) => f(((x[i] + x[(i + 1) % n]) / 2) * sx), my = (i) => f(((y[i] + y[(i + 1) % n]) / 2) * sy)
    let d = `M${mx(n - 1)} ${my(n - 1)}`
    for (let i = 0; i < n; i++) d += `Q${f(x[i] * sx)} ${f(y[i] * sy)} ${mx(i)} ${my(i)}`
    return d + 'Z'
  }
}
