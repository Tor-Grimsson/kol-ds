
const flags = (args) => {
  const f = new Set()
  const rest = []
  let n = null
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '-n' && args[i + 1] !== undefined) { n = Number(args[++i]); continue }
    if (/^-\d+$/.test(a)) { n = Number(a.slice(1)); continue }
    if (/^-[a-z]+$/i.test(a)) { [...a.slice(1)].forEach((c) => f.add(c)); continue }
    rest.push(a)
  }
  return { f, rest, n }
}

async function input(io, files) {
  if (files.length && io.fs) {
    const all = []
    for (const p of files) all.push(...(await io.fs.read(p, { env: io.env })).replace(/\n$/, '').split('\n'))
    return all
  }
  return io.stdin ?? []
}

const sleep = (ms, signal) => new Promise((resolve, reject) => {
  const t = setTimeout(resolve, ms)
  signal?.addEventListener('abort', () => { clearTimeout(t); reject(new Error('stopped')) }, { once: true })
})

export const FILTERS = {
  echo: ([, ...args], io) => { io.out(args.join(' ')); return 0 },
  grep: async ([, ...args], io) => {
    const { f, rest } = flags(args)
    const [pattern, ...files] = rest
    if (pattern === undefined) { io.err('usage: grep [-ivc] <pattern> [file]'); return 2 }
    let re
    try { re = new RegExp(pattern, f.has('i') ? 'i' : '') } catch { re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), f.has('i') ? 'i' : '') }
    const hits = (await input(io, files)).filter((l) => re.test(l) !== f.has('v'))
    if (f.has('c')) io.out(String(hits.length)); else hits.forEach((l) => io.out(l))
    return hits.length ? 0 : 1
  },
  head: async ([, ...args], io) => { const { rest, n } = flags(args); (await input(io, rest)).slice(0, n ?? 10).forEach((l) => io.out(l)); return 0 },
  tail: async ([, ...args], io) => { const { rest, n } = flags(args); (await input(io, rest)).slice(-(n ?? 10)).forEach((l) => io.out(l)); return 0 },
  wc: async ([, ...args], io) => {
    const { f, rest } = flags(args)
    const lines = await input(io, rest)
    const words = lines.join(' ').split(/\s+/).filter(Boolean).length
    const chars = lines.reduce((a, l) => a + l.length + 1, 0)
    if (f.has('l')) io.out(String(lines.length))
    else if (f.has('w')) io.out(String(words))
    else if (f.has('c')) io.out(String(chars))
    else io.out(`${String(lines.length).padStart(8)}${String(words).padStart(8)}${String(chars).padStart(8)}`)
    return 0
  },
  sort: async ([, ...args], io) => {
    const { f, rest } = flags(args)
    const lines = [...(await input(io, rest))]
    lines.sort(f.has('n') ? (a, b) => parseFloat(a) - parseFloat(b) : (a, b) => a.localeCompare(b))
    if (f.has('r')) lines.reverse()
    ;(f.has('u') ? [...new Set(lines)] : lines).forEach((l) => io.out(l))
    return 0
  },
  uniq: async ([, ...args], io) => { const { rest } = flags(args); (await input(io, rest)).filter((l, i, a) => l !== a[i - 1]).forEach((l) => io.out(l)); return 0 },
  seq: ([, a, b], io) => { const [from, to] = b === undefined ? [1, Number(a)] : [Number(a), Number(b)]; for (let i = from; i <= to && i - from < 10000; i++) io.out(String(i)); return 0 },
  sleep: async ([, s = '1'], io) => { await sleep(Number(s) * 1000, io.signal); return 0 },
  true: () => 0,
  false: () => 1,
}
