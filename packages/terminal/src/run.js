import { keysOf } from './keys.js'

const ON = '\x1b[?1049h\x1b[?25l\x1b[?2004h'
const MOUSE = '\x1b[?1000h\x1b[?1006h'
const OFF = '\x1b[?1006l\x1b[?1000l\x1b[0m\x1b[?2004l\x1b[?25h\x1b[?1049l'
const PASTE = '\x1b[200~'
const PASTED = '\x1b[201~'

/**
 * Runs a program in this terminal: the alternate screen, its keys, a redraw on resize, and the terminal put back on quit,
 * Ctrl+C, a signal and a crash.
 * @param {object} program  `{ title, mouse, start({ cols, rows, draw, exit }) }`; `start` answers `{ key, paste, resize, stop }`, and with `mouse` also `{ click(col, row), wheel(by) }`
 * @returns {Promise<number>} the exit code; it rejects with the error a program left with
 */
export function run(program) {
  const { stdin, stdout } = process
  const size = () => [stdout.columns || Number(process.env.COLUMNS) || 100, stdout.rows || Number(process.env.LINES) || 32]
  return new Promise((resolve, reject) => {
    let app = null, over = false, pasting = null
    const restore = () => {
      stdout.write(OFF)
      if (stdin.isTTY) stdin.setRawMode(false)
      stdin.pause()
    }
    const leave = (code = 0, error = null) => {
      if (over) return
      over = true
      stdin.off('data', onData)
      stdout.off('resize', onResize)
      process.off('SIGINT', onSignal)
      process.off('SIGTERM', onSignal)
      process.off('uncaughtException', onCrash)
      process.off('unhandledRejection', onCrash)
      try { app?.stop?.() } catch (e) { error ??= e }
      restore()
      process.off('exit', restore)
      if (error) reject(error); else resolve(code)
    }
    const safely = (fn) => { try { fn() } catch (e) { leave(1, e) } }
    const onSignal = () => leave(0)
    const onCrash = (e) => leave(1, e instanceof Error ? e : new Error(String(e)))
    const onResize = () => safely(() => app?.resize?.(...size()))
    const point = (button, col, row, up) => {
      if (button === 0 && !up) safely(() => app?.click?.(col - 1, row - 1))
      else if (button === 64 || button === 65) safely(() => app?.wheel?.(button === 64 ? -1 : 1))
    }
    const press = (text) => {
      const parts = program.mouse ? text.split(/\x1b\[<(\d+);(\d+);(\d+)([Mm])/) : [text]
      for (let i = 0; i < parts.length; i += 5) {
        type(parts[i])
        if (i + 4 < parts.length && !over) point(Number(parts[i + 1]), Number(parts[i + 2]), Number(parts[i + 3]), parts[i + 4] === 'm')
      }
    }
    const type = (text) => {
      for (const key of keysOf(text)) {
        if (over) return
        if (key === 'ctrl+c') leave(0)
        else safely(() => app?.key?.(key))
      }
    }
    const onData = (bytes) => {
      let rest = bytes
      while (rest && !over) {
        const mark = pasting === null ? PASTE : PASTED
        const at = rest.indexOf(mark)
        const part = at < 0 ? rest : rest.slice(0, at)
        rest = at < 0 ? '' : rest.slice(at + mark.length)
        if (pasting === null) {
          press(part)
          if (at >= 0) pasting = ''
        } else {
          pasting += part
          if (at >= 0) {
            const text = pasting
            pasting = null
            if (app?.paste) safely(() => app.paste(text))
            else press(text)
          }
        }
      }
    }
    process.on('exit', restore)
    process.on('SIGINT', onSignal)
    process.on('SIGTERM', onSignal)
    process.on('uncaughtException', onCrash)
    process.on('unhandledRejection', onCrash)
    stdout.write(program.mouse ? ON + MOUSE : ON)
    if (stdin.isTTY) stdin.setRawMode(true)
    stdin.setEncoding('utf8')
    stdin.resume()
    stdin.on('data', onData)
    stdout.on('resize', onResize)
    const draw = (frame) => { if (!over) stdout.write(`\x1b[H${frame.split('\n').join('\x1b[K\n')}\x1b[K\x1b[J`) }
    safely(() => {
      const [cols, rows] = size()
      app = program.start({ cols, rows, draw, exit: leave })
      if (over) app?.stop?.()
    })
  })
}
