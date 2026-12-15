
const FM = /^---\n([\s\S]*?)\n---/
export function isBrandBook(source = '') {
  const fm = FM.exec(source)?.[1] ?? ''
  return /^type:\s*["']?brand["']?\s*$/m.test(fm) || /\btype\/brand-book\b/.test(fm)
}

const HEX = /^#[0-9a-f]{3,8}$/i
const IMG = /^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)$/
const EMBED = /^!\[\[[^\]]+\]\]$/
const cells = (line) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/^`(.*)`$/, '$1').replace(/\\\|/g, '|'))

function tableOf(lines) {
  const head = cells(lines[0]).map((h) => h.toLowerCase())
  const rows = lines.slice(2).map((l) => Object.fromEntries(cells(l).map((c, j) => [head[j], c])))
  return { head, rows }
}

function tableBlock(lines) {
  const { head, rows } = tableOf(lines)
  const has = (...k) => k.every((x) => head.includes(x))
  if (has('stop', 'value') && rows.every((r) => HEX.test(r.value) && /^(anchor\.?)?$/i.test(r.note ?? '')))
    return { kind: 'ramp', stops: rows.map((r) => ({ stop: r.stop, hex: r.value, anchor: Boolean(r.note) })) }
  if (has('token', 'cut') && rows.every((r) => /^--kol-font-family/.test(r.token)))
    return { kind: 'families', rows: rows.map((r) => ({ token: r.token, role: r.role ?? '', cut: r.cut, weights: r.weights ?? '' })) }
  if (has('class') && rows.every((r) => /^\.kol-[\w-]+$/.test(r.class)))
    return { kind: 'scale', rows: rows.map((r) => ({ cls: r.class, family: r.family ?? '', weight: r.weight ?? '' })) }
  return null
}

const imageOf = (line) => {
  const m = IMG.exec(line)
  return m ? { src: m[2], alt: m[1], title: m[3] } : { raw: line }
}

export function brandBlocks(body = '') {
  const lines = body.split('\n')
  const blocks = []
  let md = []
  const flush = () => { if (md.join('').trim()) blocks.push({ kind: 'md', text: md.join('\n') }); md = [] }
  let fence = null
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const t = line.trim()
    const f = /^(`{3,}|~{3,})/.exec(t)?.[1]
    if (fence) { md.push(line); if (f && f[0] === fence[0] && f.length >= fence.length) fence = null; continue }
    if (f) { fence = f; md.push(line); continue }
    if (t.startsWith('|') && /^\|?\s*:?-{3,}/.test(lines[i + 1]?.trim() ?? '')) {
      let j = i
      while (j < lines.length && lines[j].trim().startsWith('|')) j++
      const block = tableBlock(lines.slice(i, j))
      if (block) { flush(); blocks.push(block) } else md.push(...lines.slice(i, j))
      i = j - 1
      continue
    }
    if (IMG.test(t) || EMBED.test(t)) {
      const items = []
      let j = i
      while (j < lines.length) {
        const u = lines[j].trim()
        if (IMG.test(u) || EMBED.test(u)) items.push(imageOf(u))
        else if (u) break
        j++
      }
      while (j > i && !lines[j - 1].trim()) j--
      flush()
      blocks.push({ kind: 'images', items })
      i = j - 1
      continue
    }
    md.push(line)
  }
  flush()
  return blocks
}
