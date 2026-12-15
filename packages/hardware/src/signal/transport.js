
export const TRANSPORT_MODES = ['forward', 'reverse', 'pingpong']
export const TRANSPORT_DEFAULTS = { playing: false, rate: 1, mode: 'forward', loopIn: 0, loopOut: 8, swing: 0, ease: 0, looping: false, hold: false }

const nowSec = () => (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000
const easeInOut = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2)
const wrap = (x, m) => ((x % m) + m) % m

const swingU = (u, s) => {
  if (!s) return u
  const m = 0.5 + s * 0.4
  return u < m ? (u / m) * 0.5 : 0.5 + ((u - m) / (1 - m)) * 0.5
}
const swung = (r, L, s) => (s ? (Math.floor(r / L) + swingU(wrap(r, L) / L, s)) * L : r)

export function createTransport(initial = {}) {
  let state = { ...TRANSPORT_DEFAULTS, ...initial }
  let base = 0
  let anchor = nowSec()
  let held = 0
  let epoch = 0
  const listeners = new Set()
  const emit = () => listeners.forEach((l) => l())

  const raw = () => (state.playing ? base + (nowSec() - anchor) * state.rate : base)
  const windowOf = () => ({ a: Math.min(state.loopIn, state.loopOut), L: Math.max(0.1, Math.abs(state.loopOut - state.loopIn)) })

  function shape(r) {
    const { mode, swing, ease, looping } = state
    const { a, L } = windowOf()
    const s = swing / 100
    if (mode === 'forward' && !looping) return swung(r, L, s)
    const t = swung(r, L, s)
    if (mode === 'forward') return a + wrap(t, L)
    if (mode === 'reverse') return a + (L - wrap(t, L))
    const p = wrap(t, 2 * L) / L
    const leg = p <= 1 ? p : 2 - p
    return a + (leg + (easeInOut(leg) - leg) * ease) * L
  }

  const set = (patch) => {
    if (patch.hold === true && !state.hold) held = shape(raw())
    base = raw()
    anchor = nowSec()
    state = { ...state, ...patch }
    emit()
  }

  const transport = {
    now: () => (state.hold ? held : shape(raw())),
    phase() { const { a, L } = windowOf(); return wrap(transport.now() - a, L) / L },
    get playing() { return state.playing },
    get state() { return state },
    get epoch() { return epoch },
    get loopSeconds() { return windowOf().L },
    play() { if (!state.playing) set({ playing: true }) },
    pause() { if (state.playing) set({ playing: false }) },
    toggle() { if (state.playing) transport.pause(); else transport.play() },
    stop() { base = 0; anchor = nowSec(); epoch++; state = { ...state, playing: false }; emit() },
    home() { base = 0; anchor = nowSec(); epoch++; emit() },
    end() {
      const { L } = windowOf()
      const free = state.mode === 'forward' && !state.looping
      base = free ? Math.max(state.loopIn, state.loopOut) : L - 0.001
      anchor = nowSec()
      emit()
    },
    seek(r) { base = Math.max(0, r); anchor = nowSec(); emit() },
    seekPhase(u) { const { L } = windowOf(); transport.seek(wrap(u, 1) * L) },
    setLoopSeconds(s) { const n = Math.max(0.1, Number(s) || 0.1); set({ loopOut: Math.min(state.loopIn, state.loopOut) + n }) },
    reset() { const { playing, ...shapeDefaults } = TRANSPORT_DEFAULTS; set(shapeDefaults) },
    set,
    subscribe(l) { listeners.add(l); return () => listeners.delete(l) },
  }
  return transport
}

export function seekToSeconds(transport, sec) {
  const t = transport.state
  const a = Math.min(t.loopIn, t.loopOut)
  const L = Math.max(0.1, Math.abs(t.loopOut - t.loopIn))
  if (t.mode === 'forward' && !t.looping) return transport.seek(sec)
  const u = Math.max(0, Math.min(L - 0.001, sec - a))
  if (t.mode === 'reverse') return transport.seek(L - u)
  return transport.seek(u)
}
