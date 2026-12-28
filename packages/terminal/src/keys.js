const CSI = { A: 'up', B: 'down', C: 'right', D: 'left', H: 'home', F: 'end', Z: 'shift+tab', P: 'f1', Q: 'f2', R: 'f3', S: 'f4' }
const TILDE = { 1: 'home', 2: 'insert', 3: 'delete', 4: 'end', 5: 'pageup', 6: 'pagedown', 7: 'home', 8: 'end', 11: 'f1', 12: 'f2', 13: 'f3', 14: 'f4', 15: 'f5' }
const MODS = (n) => [(n - 1) & 4 && 'ctrl+', (n - 1) & 2 && 'alt+', (n - 1) & 1 && 'shift+'].filter(Boolean).join('')
const PLAIN = { '\r': 'enter', '\n': 'enter', '\t': 'tab', '\x7f': 'backspace', '\b': 'backspace', '\x1b': 'esc', '\0': 'ctrl+space' }

/**
 * What a terminal sent, as key names: `up`, `enter`, `esc`, `ctrl+s`, `alt+z`, `shift+tab`, or the character itself.
 * @param {string} text  the bytes read, which may hold several keys or a paste
 * @returns {string[]}
 */
export function keysOf(text) {
  const out = []
  let rest = String(text).replace(/\x1b\[20[01]~/g, '').replace(/\r\n/g, '\r')
  while (rest) {
    const csi = rest.match(/^\x1b\[([0-9;]*)([A-Za-z~])/) ?? rest.match(/^\x1bO()([A-Z])/)
    if (csi) {
      const [first, mod] = csi[1].split(';').map(Number)
      const name = csi[2] === '~' ? TILDE[first] : CSI[csi[2]]
      if (name) out.push((mod > 1 ? MODS(mod) : '') + name)
      rest = rest.slice(csi[0].length)
      continue
    }
    const [ch] = rest
    const next = [...rest][1]
    if (ch === '\x1b' && next && next > ' ' && next !== '\x7f') { out.push(`alt+${next}`); rest = rest.slice(1 + next.length); continue }
    const n = ch.codePointAt(0)
    out.push(PLAIN[ch] ?? (n < 27 ? `ctrl+${String.fromCharCode(n + 96)}` : n < 32 ? `ctrl+${'\\]^_'[n - 28]}` : ch))
    rest = rest.slice(ch.length)
  }
  return out
}

const EVENT = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'enter', Escape: 'esc', Tab: 'tab', Backspace: 'backspace', Delete: 'delete', Home: 'home', End: 'end', PageUp: 'pageup', PageDown: 'pagedown', F1: 'f1', F2: 'f2', F3: 'f3', F4: 'f4' }

/** A browser's key event under the same names, or null for one that is the browser's own (⌘ with anything but Enter, a lone Shift). */
export function keyOfEvent(e) {
  if (e.metaKey) return e.key === 'Enter' ? 'ctrl+enter' : null
  const named = EVENT[e.key]
  if (named) return (e.ctrlKey ? 'ctrl+' : '') + (e.altKey ? 'alt+' : '') + (e.shiftKey ? 'shift+' : '') + named
  if (e.ctrlKey && !e.altKey) return e.code === 'Space' ? 'ctrl+space' : e.key.length === 1 ? `ctrl+${e.key.toLowerCase()}` : null
  return [...e.key].length === 1 ? e.key : null
}
