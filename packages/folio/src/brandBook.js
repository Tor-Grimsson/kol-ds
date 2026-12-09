/* A BRAND BOOK IN MARKDOWN (FolioBrandBookMode, plan-2026-12-09-folio-tickets-and-leftovers 1.4): a document whose
   frontmatter says `type: brand` (or carries the `type/brand-book` tag, as kol-website's brand book does) reads in
   brand-book mode. Its body is cut into blocks here, plain text so a check can run it in node; MarkdownBrandBook.jsx
   draws them:
     ramp      a table of Stop and Value, every value a hex, its notes only "Anchor." → a row of swatches
     families  a table of Token and Cut, the tokens font families → a specimen per family
     scale     a table of Class, every class a `.kol-` class → a specimen per class
     images    images standing alone, one after another (an embed as `![[name]]` or resolved) → a grid, one per cell
     md        everything else, read as Folio reads it now
   A table that fits none of these stays a table. */

const FM = /^---\n([\s\S]*?)\n---/
export function isBrandBook(source = '') {
  const fm = FM.exec(source)?.[1] ?? ''
  return /^type:\s*["']?brand["']?\s*$/m.test(fm) || /\btype\/brand-book\b/.test(fm)
}

const HEX = /^#[0-9a-f]{3,8}$/i
const IMG = /^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)$/
const EMBED = /^!\[\[[^\]]+\]\]$/
const cells = (line) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/^`(.*)`$/, '$1').replace(/\\\|/g, '|'))

/* a GFM table's lines → its header and rows (the rule line dropped), each row keyed by the header lower-cased */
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

/* the body (frontmatter off, embeds resolved as bodyOf leaves them) → blocks in order */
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
    /* a table: a row, then its rule line */
    if (t.startsWith('|') && /^\|?\s*:?-{3,}/.test(lines[i + 1]?.trim() ?? '')) {
      let j = i
      while (j < lines.length && lines[j].trim().startsWith('|')) j++
      const block = tableBlock(lines.slice(i, j))
      if (block) { flush(); blocks.push(block) } else md.push(...lines.slice(i, j))
      i = j - 1
      continue
    }
    /* images standing alone, blank lines between them */
    if (IMG.test(t) || EMBED.test(t)) {
      const items = []
      let j = i
      while (j < lines.length) {
        const u = lines[j].trim()
        if (IMG.test(u) || EMBED.test(u)) items.push(imageOf(u))
        else if (u) break
        j++
      }
      /* the blank lines after the last image go back to the text */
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
