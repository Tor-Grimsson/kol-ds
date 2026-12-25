import { parseLine, literal, hasGlob } from './parse.js'
import { FILTERS } from './filters.js'

export const textOf = (l) => (typeof l === 'string' ? l : l?.text ?? '')

export function createShell({ programs = {}, fallback = null, fs = null, host = {}, aliases = () => ({}) } = {}) {
  const table = { ...FILTERS, ...programs }
  const names = () => Object.keys(table)
  let last = 0

  const vars = (io) => ({ '?': String(last), HOME: '/home/guest', PWD: io.env?.cwd ?? '/home/guest', USER: 'guest', THEME: io.env?.theme ?? '', ...(io.env?.vars ?? {}) })
  async function expand(word, io) {
    const v = vars(io)
    const w = word.replace(/\$(\?|\{(\w+)\}|(\w+))/g, (m, q, a, b) => v[q === '?' ? '?' : a ?? b] ?? '')
    if (!hasGlob(w) || !fs) return [literal(w)]
    const slash = w.lastIndexOf('/')
    const folder = slash >= 0 ? w.slice(0, slash + 1) : ''
    const re = new RegExp(`^${literal(w.slice(slash + 1).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.'))}$`)
    let hits = []
    try { hits = (await fs.list(literal(folder) || '.', { env: io.env })).filter((e) => !e.name.startsWith('.') && re.test(e.name)).map((e) => literal(folder) + e.name).sort() } catch { hits = [] }
    return hits.length ? hits : [literal(w)]
  }

  async function runStage(stage, io, depth = 0) {
    const argv = []
    for (const w of stage.argv) argv.push(...(await expand(w, io)))
    const [name, ...args] = argv
    const alias = depth === 0 && aliases()[name]
    if (alias) return exec([alias, ...args.map((a) => (/\s/.test(a) ? `"${a}"` : a))].join(' '), io, 1)
    const prog = table[name?.toLowerCase?.()]
    if (prog) return (await prog([name, ...args], io)) ?? 0
    if (fallback) return (await fallback(stage.raw, io)) ?? 0
    io.err(`zsh: command not found: ${name}`)
    return 127
  }

  async function runPipeline(pipeline, base, depth = 0) {
    let stdin = null
    let code = 0
    for (let i = 0; i < pipeline.length; i++) {
      if (base.signal.aborted) return 130
      const stage = pipeline[i]
      const last = i === pipeline.length - 1
      const buffer = []
      const toFile = stage.out && fs
      const errs = []
      const errFile = stage.errOut && fs
      if (stage.in && fs) {
        try { stdin = (await fs.read(stage.in, { env: base.env })).replace(/\n$/, '').split('\n') } catch (e) { base.err(`zsh: ${e.message}`); return 1 }
      }
      const io = { ...base, stdin, piped: !last || !!toFile, out: last && !toFile ? base.out : (l) => buffer.push(textOf(l)), err: errFile ? (l) => errs.push(textOf(l)) : base.err }
      try {
        code = await runStage(stage, io, depth)
      } catch (e) {
        if (base.signal.aborted) return 130
        io.err(`${stage.argv[0]}: ${e.message}`)
        code = 1
      }
      if (errFile) {
        try { await fs.write(stage.errOut.path, errs.join('\n') + (errs.length ? '\n' : ''), { append: stage.errOut.append, env: base.env }) } catch (e) { base.err(`zsh: ${e.message}`); code = 1 }
      }
      if (toFile) {
        try { await fs.write(stage.out.path, buffer.join('\n') + (buffer.length ? '\n' : ''), { append: stage.out.append, env: base.env }) } catch (e) { base.err(`zsh: ${e.message}`); code = 1 }
        stdin = []
      } else stdin = buffer
    }
    return code
  }

  async function exec(line, io, depth = 0) {
    const chains = parseLine(line)
    let code = 0
    for (const { op, pipeline } of chains) {
      if (op === '&&' && code !== 0) continue
      if (op === '||' && code === 0) continue
      code = await runPipeline(pipeline, io, depth)
      last = code
      if (code === 130) { if (!depth) io.err('^C'); return 130 }
    }
    return code
  }

  return { exec, names, table, host }
}
