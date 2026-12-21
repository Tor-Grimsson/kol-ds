const SPAN = 12
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
export const SPREAD = 0.12

const tangent = (v, k) => (k === 0 ? v[1] - v[0] : k === v.length - 1 ? v[k] - v[k - 1] : (v[k + 1] - v[k - 1]) / 2)
function curve(v, i, s) {
  const s2 = s * s, s3 = s2 * s
  return (2 * s3 - 3 * s2 + 1) * v[i] + (s3 - 2 * s2 + s) * tangent(v, i) + (3 * s2 - 2 * s3) * v[i + 1] + (s3 - s2) * tangent(v, i + 1)
}
/** The line as short straight pieces: `[x, y, span]` each, span counting the points passed. */
export function linePath(points, line) {
  const p = line.ids.map((i) => points[i])
  if (p.length < 2) return []
  const xs = p.map((q) => q.x), ys = p.map((q) => q.y), out = []
  for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < SPAN; k++) out.push([curve(xs, i, k / SPAN), curve(ys, i, k / SPAN), i + k / SPAN])
  return [...out, [xs.at(-1), ys.at(-1), p.length - 1]]
}

export function freeformFromStops(at) {
  const spots = [[0.2, 0.2], [0.8, 0.25], [0.25, 0.8], [0.8, 0.75]]
  return { points: spots.map(([x, y], i) => ({ x, y, spread: SPREAD, ...at(i / 3) })), lines: [] }
}
export const freeformMove = (g, i, x, y) => ({ ...g, points: g.points.map((p, j) => (j === i ? { ...p, x: clamp(x), y: clamp(y) } : p)) })
export const freeformSet = (g, i, next) => ({ ...g, points: g.points.map((p, j) => (j === i ? { ...p, ...next } : p)) })
export function freeformRemove(g, i) {
  if (g.points.length < 2) return g
  const lines = g.lines.map((l) => ({ ...l, ids: l.ids.filter((k) => k !== i).map((k) => (k > i ? k - 1 : k)) })).filter((l) => l.ids.length > 1)
  return { points: g.points.filter((_, j) => j !== i), lines }
}
export const freeformFlip = (g) => ({ points: g.points.map((p) => ({ ...p, x: 1 - p.x })), lines: g.lines.map((l) => ({ ...l, sharp: l.sharp && (l.sharp === 'left' ? 'right' : 'left') })) })
export const freeformRotate = (g) => ({ ...g, points: g.points.map((p) => ({ ...p, x: 1 - p.y, y: p.x })) })

const VERTEX = `#version 300 es
in vec2 at; out vec2 uv; void main() { uv = vec2(at.x, 1.0 - at.y); gl_Position = vec4(at * 2.0 - 1.0, 0.0, 1.0); }`
const FRAGMENT = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv; out vec4 result;
uniform sampler2D data; uniform int points; uniform int lines; uniform float aspect; uniform float pixel;
vec4 read(int i, int row) { return texelFetch(data, ivec2(i, row), 0); }
float side2(vec2 a, vec2 b) { return a.x * b.y - a.y * b.x; }
float pull(float d2) { return pow(d2 + 1e-7, -1.5); }
void main() {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec4 sum = vec4(0.0); float total = 0.0;
  vec4 edgeSum = vec4(0.0); float edgeTotal = 0.0; float cover = -1.0;
  for (int i = 0; i < points; i++) {
    vec4 q = read(i, 0); vec2 d = p - q.xy;
    float w = q.z * q.z * q.z * pull(dot(d, d));
    sum += read(i, 1) * w; total += w;
  }
  for (int l = 0; l < lines; l++) {
    vec4 head = read(l, 2); int first = int(head.x), count = int(head.y);
    vec4 part = vec4(0.0); float weight = 0.0, angle = 0.0, near = 1e9, nearSide = 1.0, nearHold = 0.0;
    for (int k = first; k < first + count; k++) {
      vec4 ab = read(k, 3), more = read(k, 6); vec2 a = ab.xy, b = ab.zw, run = b - a, d = p - a;
      float len2 = max(dot(run, run), 1e-9), t = clamp(dot(d, run) / len2, 0.0, 1.0);
      vec2 off = d - run * t; float d2 = dot(off, off);
      float r = mix(more.x, more.y, t), hold = mix(more.z, more.w, t);
      float w = r * r * sqrt(len2) * pull(d2);
      part += mix(read(k, 4), read(k, 5), t) * w; weight += w;
      if (head.z != 0.0) {
        angle += 0.5 * (more.z + more.w) * atan(side2(a - p, b - p), dot(a - p, b - p));
        if (d2 < near) { near = d2; nearSide = side2(run, d) < 0.0 ? -1.0 : 1.0; nearHold = hold; }
      }
    }
    if (head.z != 0.0) {
      float d = sqrt(near), soft = nearSide * head.z;
      float far = smoothstep(-0.35, 0.65, angle / 3.14159265 * head.z);
      float close = soft > 0.0 ? 1.0 : 1.0 - nearHold;
      float blend = min(d / 0.14, 1.0); blend *= blend; blend *= blend;
      float v = mix(close, far, blend);
      if (d < pixel) {
        cover = clamp(0.5 + 0.5 * soft * d / pixel, 0.0, 1.0);
        edgeSum = part * nearHold; edgeTotal = weight * nearHold; v = 1.0 - nearHold;
      }
      part *= v; weight *= v;
    }
    sum += part; total += weight;
  }
  vec4 c = sum / total;
  if (cover >= 0.0 && edgeTotal > 0.0) c = mix(c, (sum + edgeSum) / (total + edgeTotal), cover);
  result = c;
}`

let shared
function context() {
  if (shared) return shared
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, code); gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program); gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  const at = gl.getAttribLocation(program, 'at')
  gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, key, value)
  const uniform = Object.fromEntries(['points', 'lines', 'aspect', 'pixel'].map((name) => [name, gl.getUniformLocation(program, name)]))
  canvas.addEventListener('webglcontextlost', () => { shared = null })
  return (shared = { canvas, gl, uniform })
}

const taper = (t) => 1 - (1 - clamp(t)) ** 5
/** Draws the gradient over the whole canvas, at the size the canvas has on the page. */
export function drawFreeform(canvas, { points, lines = [] }) {
  if (!canvas || !points?.length) return
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const width = Math.max(1, Math.round(canvas.clientWidth * ratio)), height = Math.max(1, Math.round(canvas.clientHeight * ratio))
  if (canvas.width !== width) canvas.width = width
  if (canvas.height !== height) canvas.height = height
  const ctx = context()
  if (!ctx) return
  const { gl, uniform } = ctx, aspect = width / height
  const ink = (p) => { const o = p.opacity ?? 1; return [...rgb(p.color).map((c) => c * o), o] }
  const inks = points.map(ink), paths = lines.map((l) => linePath(points, l)).map((path, i) => ({ path, line: lines[i] })).filter(({ path }) => path.length)
  const inLine = new Set(paths.flatMap(({ line }) => line.ids))
  const free = points.map((p, i) => ({ p, i })).filter(({ i }) => !inLine.has(i))
  const pieces = paths.reduce((n, { path }) => n + path.length - 1, 0)
  const wide = Math.max(1, free.length, pieces), data = new Float32Array(wide * 7 * 4)
  const put = (i, row, v) => data.set(v, (row * wide + i) * 4)
  free.forEach(({ p, i }, n) => { put(n, 0, [p.x * aspect, p.y, p.spread ?? SPREAD, 0]); put(n, 1, inks[i]) })
  let k = 0
  paths.forEach(({ path, line }, n) => {
    const last = line.ids.length - 1, first = k
    const mixAt = (span, of) => { const i = Math.min(Math.floor(span), last - 1), s = span - i; return of(line.ids[i]) * (1 - s) + of(line.ids[i + 1]) * s }
    const hold = (span) => taper(span / last / 0.5) * taper((1 - span / last) / 0.5)
    for (let j = 0; j < path.length - 1; j++, k++) {
      const a = path[j], b = path[j + 1]
      put(k, 3, [a[0] * aspect, a[1], b[0] * aspect, b[1]])
      put(k, 4, [0, 1, 2, 3].map((c) => mixAt(a[2], (id) => inks[id][c])))
      put(k, 5, [0, 1, 2, 3].map((c) => mixAt(b[2], (id) => inks[id][c])))
      put(k, 6, [mixAt(a[2], (id) => points[id].spread ?? SPREAD), mixAt(b[2], (id) => points[id].spread ?? SPREAD), hold(a[2]), hold(b[2])])
    }
    put(n, 2, [first, k - first, line.sharp === 'left' ? 1 : line.sharp === 'right' ? -1 : 0, 0])
  })
  if (ctx.canvas.width < width) ctx.canvas.width = width
  if (ctx.canvas.height < height) ctx.canvas.height = height
  gl.viewport(0, ctx.canvas.height - height, width, height)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, wide, 7, 0, gl.RGBA, gl.FLOAT, data)
  gl.uniform1i(uniform.points, free.length); gl.uniform1i(uniform.lines, paths.length)
  gl.uniform1f(uniform.aspect, aspect); gl.uniform1f(uniform.pixel, 0.75 / height)
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  const out = canvas.getContext('2d', { willReadFrequently: true })
  out.clearRect(0, 0, width, height)
  out.drawImage(ctx.canvas, 0, 0, width, height, 0, 0, width, height)
}

/** The color the canvas shows at a spot, x and y from 0 to 1. */
export function colorAt(canvas, x, y) {
  const at = (v, size) => clamp(Math.round(v * size), 0, size - 1)
  const [r, g, b, a] = canvas.getContext('2d').getImageData(at(x, canvas.width), at(y, canvas.height), 1, 1).data
  return { color: `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`.toUpperCase(), opacity: Math.round(a / 2.55) / 100 }
}
