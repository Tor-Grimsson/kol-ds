import contentMain from '../extension/content-main.js?raw'
import { DEFAULT_CONFIG } from '../extension/lib/config.js'

const HELP = [...contentMain.slice(contentMain.indexOf('const lines = ['), contentMain.indexOf('console.log(lines.join')).matchAll(/^\s*'((?:[^'\\]|\\.)*)',?\s*$/gm)].map((m) => m[1].replace(/\\(.)/g, '$1'))
const E = (code, text) => `\x1b[${code}m${text}\x1b[0m`
const READY = `${E('1;31', 'vcap')} ready. vcap.help() for usage.`
const ASK = E('90', '>')
const ANSWER = E('90', '<')
const CALL = 'vcap.help()'
const CODECS = { mp4H264: 'video/mp4;codecs=avc1.42E01E', webmVp9: 'video/webm;codecs=vp9', webmVp8: 'video/webm;codecs=vp8' }

/** The help as Chrome's console prints it: the ready line, `vcap.help()` typed, and its answer. */
export const consoleLines = () => [READY, `${ASK} ${CALL}`, ...HELP, `${ANSWER} ${E('90', 'undefined')}`, `${ASK} `]

const show = (v) => {
  if (v === undefined) return E('90', 'undefined')
  if (typeof v === 'string') return E('32', `'${v}'`)
  if (v === null || typeof v !== 'object') return E('34', String(v))
  if (Array.isArray(v)) return `[${v.map(show).join(', ')}]`
  return `{ ${Object.entries(v).map(([k, x]) => `${k}: ${show(x)}`).join(', ')} }`
}

const makeVcap = (say) => {
  let defaults = { ...DEFAULT_CONFIG }, mode = 'idle'
  const check = (o) => {
    if (![0.5, 1, 2].includes(o.scale)) throw new Error(`vcap: scale must be 0.5, 1, or 2 (got ${o.scale})`)
    if (!['auto', 'mp4', 'webm'].includes(o.format)) throw new Error(`vcap: format must be 'auto', 'mp4', or 'webm'`)
    if (o.isolate !== false && !['hide', 'clone'].includes(o.isolate)) throw new Error(`vcap: isolate must be false, 'hide', or 'clone'`)
    if (o.background === 'transparent' && !o.isolate) throw new Error(`vcap: background:'transparent' requires isolate`)
    if ((o.isolate || o.stripEffects) && !o.selector) throw new Error('vcap: isolate/stripEffects require a selector')
  }
  return Object.freeze({
    start(first, more) {
      check({ ...defaults, ...(typeof first === 'string' ? { ...more, selector: first } : first) })
      mode = 'armed'
      say(`${E('1;31', 'vcap')} armed. press the vcap hotkey to begin.`)
      return { message: 'armed. press the vcap hotkey to begin.' }
    },
    stop() { mode = 'idle'; return { ok: true } },
    config(opts) { if (opts && typeof opts === 'object') defaults = { ...defaults, ...opts }; return { ...defaults } },
    status: () => ({ mode }),
    capabilities: () => Object.fromEntries(Object.entries(CODECS).map(([k, type]) => [k, !!globalThis.MediaRecorder?.isTypeSupported(type)])),
    help() { HELP.forEach(say) },
  })
}

/**
 * vcap's console as a terminal program.
 * @param {'still'|'typed'|'live'} mode  all of it at once; typed out; or a prompt that answers vcap's calls
 */
export const consoleProgram = (mode) => ({
  title: 'console',
  about: 'What vcap prints in the devtools console.',
  keys: mode === 'live' ? [['enter', 'run'], ['up', 'last line'], ['ctrl+l', 'clear']] : [],
  start({ rows, draw }) {
    let lines = [], input = '', timer = null, at = -1
    const past = []
    const paint = (prompt = true) => draw([...lines, ...(prompt ? [`${ASK} ${input}█`] : [])].slice(-(rows - 1)).map((l) => ` ${l}`).join('\n'), { typing: mode === 'live' })
    const stop = () => clearTimeout(timer)
    if (mode === 'still') { draw(consoleLines().map((l) => ` ${l}`).join('\n')); return { key() {}, stop } }
    lines = [READY]
    if (mode === 'typed') {
      const out = [...HELP, `${ANSWER} ${E('90', 'undefined')}`]
      const print = () => { if (!out.length) return paint(); lines.push(out.shift()); paint(false); timer = setTimeout(print, 40) }
      const type = () => { if (input === CALL) { lines.push(`${ASK} ${input}`); input = ''; paint(false); timer = setTimeout(print, 300); return } input = CALL.slice(0, input.length + 1); paint(); timer = setTimeout(type, 90) }
      paint()
      timer = setTimeout(type, 700)
      return { key() {}, stop }
    }
    const vcap = makeVcap((l) => lines.push(l))
    const run = (src) => {
      lines.push(`${ASK} ${src}`)
      if (!src.trim()) return
      past.push(src)
      try { lines.push(`${ANSWER} ${show(new Function('vcap', `return (${src}\n)`)(vcap))}`) } catch (e) { lines.push(E('31', `Uncaught ${e.name}: ${e.message}`)) }
    }
    paint()
    return {
      key(k) {
        if (k === 'enter') { run(input); input = ''; at = -1 }
        else if (k === 'backspace') input = input.slice(0, -1)
        else if (k === 'ctrl+l') lines = []
        else if (k === 'up' && past.length) { at = at < 0 ? past.length - 1 : Math.max(0, at - 1); input = past[at] }
        else if (k === 'down') { at = at < 0 || at >= past.length - 1 ? -1 : at + 1; input = at < 0 ? '' : past[at] }
        else if ([...k].length === 1) input += k
        else return
        paint()
      },
      paste(text) { input += text.replace(/[\x00-\x1f\x7f]/g, ' '); paint() },
      stop,
    }
  },
})
