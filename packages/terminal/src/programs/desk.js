
const withHelp = (fn, line, usage) => Object.assign(fn, { help: { line, usage } })

/** A read-only mount from `{ 'ref/tmux.md': text, 'note/shell.md': text }`, mounted by the host at `desk`. */
export function deskMount(files, about = 'the desk cards: ref and note') {
  const all = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.replace(/^\/+/, ''), v]))
  return {
    about,
    list(sub) {
      const pre = sub ? `${sub}/` : ''
      const seen = new Map()
      for (const [p, text] of Object.entries(all)) {
        if (!p.startsWith(pre)) continue
        const [name, ...deeper] = p.slice(pre.length).split('/')
        seen.set(name, deeper.length ? { name, dir: true } : { name, dir: false, size: text.length })
      }
      if (sub && !seen.size) throw new Error(`no such folder: /desk/${sub}`)
      return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name))
    },
    read(sub) { if (!(sub in all)) throw new Error(`no such file: /desk/${sub}`); return all[sub] },
  }
}

/** A card cut into its head (before the first `## `) and its sections. */
export function sections(md) {
  const parts = md.split(/^(?=## )/m)
  const head = parts[0].startsWith('## ') ? '' : parts.shift()
  return { head, list: parts.map((p) => ({ title: p.split('\n')[0].replace(/^##\s+/, '').trim(), text: p })) }
}

function drawTable(rows) {
  const cells = rows.map((r) => r.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|').replace(/`/g, '')))
  const body = cells.filter((r, i) => i !== 1 && r.some(Boolean))
  const n = Math.max(...body.map((r) => r.length))
  const w = Array.from({ length: n }, (_, j) => Math.max(...body.map((r) => (r[j] ?? '').length)))
  const line = (l, m, r) => l + w.map((x) => '─'.repeat(x + 2)).join(m) + r
  const row = (r) => `│${w.map((x, j) => ` ${(r[j] ?? '').padEnd(x)} `).join('│')}│`
  return [line('┌', '┬', '┐'), row(body[0]), line('├', '┼', '┤'), ...body.slice(1).map(row), line('└', '┴', '┘')]
}

/** A card's markdown as terminal lines: titles kept, tables drawn, code marks dropped. */
export function render(md) {
  const out = []
  const lines = md.replace(/\n$/, '').split('\n')
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*\|/.test(lines[i])) {
      const t = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) t.push(lines[i++])
      i--
      out.push(...(t.length > 1 ? drawTable(t) : t))
      continue
    }
    out.push(lines[i].replace(/`/g, '').replace(/\*\*(.+?)\*\*/g, '$1'))
  }
  return out
}

/** The engine both commands share: list, `--help`, words narrow, fallback to a mention, `--grep`. */
export function deskProgram(kind, about) {
  return withHelp(async ([, card, ...words], io) => {
    const dir = `/desk/${kind}`
    let names
    try { names = (await io.fs.list(dir, { env: io.env })).filter((e) => e.name.endsWith('.md')).map((e) => e.name.replace(/\.md$/, '')) } catch {
      io.err(`${kind}: no cards here. the host mounts them at /desk/${kind}`); return 1
    }
    const read = (n) => io.fs.read(`${dir}/${n}.md`, { env: io.env })
    if (!card) {
      io.out(`${kind} cards. ${kind} <card> [word …] narrows by section title; ${kind} <card> --help lists them`)
      for (const n of names) {
        const title = (await read(n)).split('\n')[0].replace(/^#\s+/, '')
        const lead = title.startsWith(n) && /^\s*[—-]\s*/.exec(title.slice(n.length))
        io.out(`  ${n.padEnd(12)}${lead ? title.slice(n.length + lead[0].length) : title}`)
      }
      return 0
    }
    if (card === '--grep') {
      const w = words.join(' ').toLowerCase()
      if (!w) { io.err(`usage: ${kind} --grep <word>`); return 2 }
      for (const n of names) for (const s of sections(await read(n)).list) if (s.text.toLowerCase().includes(w)) io.out(`  ${kind}-${n.padEnd(10)}${s.title}`)
      return 0
    }
    if (!names.includes(card)) {
      const w = card.toLowerCase()
      let hits = 0
      for (const n of names) for (const s of sections(await read(n)).list) if (s.title.toLowerCase().includes(w)) { io.out(`  ${kind}-${n.padEnd(10)}${s.title}`); hits++ }
      if (!hits) { io.err(`${kind}: no card or section ${card}. ${kind} lists the cards`); return 1 }
      return 0
    }
    const { head, list } = sections(await read(card))
    if (words[0] === '--help') { io.out(`${kind}-${card}: its sections`); list.forEach((s) => io.out(`  ${s.title}`)); return 0 }
    const ws = words.map((w) => w.toLowerCase())
    let pick = ws.length ? list.filter((s) => ws.every((w) => s.title.toLowerCase().includes(w))) : list
    if (ws.length && !pick.length) pick = list.filter((s) => ws.every((w) => s.text.toLowerCase().includes(w)))
    if (!pick.length) { io.err(`${kind}-${card}: nothing on ${words.join(' ')}`); return 1 }
    render([ws.length ? head.split('\n')[0] : head.trimEnd(), '', ...pick.map((s) => s.text.trimEnd())].join('\n')).forEach((l) => io.out(l))
    return 0
  }, about, `${kind} [card] [word …]`)
}

export const DESK = {
  ref: deskProgram('ref', 'the desk reference cards: keys, steps, tools'),
  note: deskProgram('note', 'the desk explainer cards: what a system means'),
}
