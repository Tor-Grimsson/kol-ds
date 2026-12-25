
const OPS = ['2>>', '2>', '&&', '||', '>>', '|', ';', '>', '<']

const MARK = { $: '\u0001', '*': '\u0002', '?': '\u0003' }
const mark = (text, chars) => text.replace(chars, (c) => MARK[c])
export const literal = (w) => w.replace(/\u0001/g, '$').replace(/\u0002/g, '*').replace(/\u0003/g, '?')
export const hasGlob = (w) => /[*?]/.test(w)

export function tokenize(line) {
  const tokens = []
  let word = null
  let start = 0
  let i = 0
  const push = () => { if (word !== null) { tokens.push({ word, start, end: i }); word = null } }
  while (i < line.length) {
    const c = line[i]
    if (c === '"' || c === "'") {
      if (word === null) { word = ''; start = i }
      const close = line.indexOf(c, i + 1)
      const end = close < 0 ? line.length : close
      word += mark(line.slice(i + 1, end), c === "'" ? /[$*?]/g : /[*?]/g)
      i = end + 1
      continue
    }
    if (c === '\\' && i + 1 < line.length) { if (word === null) { word = ''; start = i } word += mark(line[i + 1], /[$*?]/g); i += 2; continue }
    if (/\s/.test(c)) { push(); i++; continue }
    const op = OPS.find((o) => line.startsWith(o, i) && (o[0] !== '2' || word === null))
    if (op) { push(); tokens.push({ op, start: i, end: i + op.length }); i += op.length; continue }
    if (word === null) { word = ''; start = i }
    word += c
    i++
  }
  push()
  return tokens
}

export function parseLine(line) {
  const tokens = tokenize(line)
  const chains = []
  let op = null
  let pipeline = []
  let stage = null
  let redirect = null
  const endStage = (at) => {
    if (stage) { stage.raw = line.slice(stage.from, at).replace(/\s*(2>>?|>>?|<)\s*\S+/g, '').trim(); delete stage.from; pipeline.push(stage) }
    stage = null
  }
  const endPipeline = (at) => { endStage(at); if (pipeline.length) chains.push({ op, pipeline }); pipeline = [] }
  for (const t of tokens) {
    if (redirect) {
      if (t.word !== undefined && stage) {
        if (redirect === '<') stage.in = literal(t.word)
        else stage[redirect[0] === '2' ? 'errOut' : 'out'] = { path: literal(t.word), append: redirect.endsWith('>>') }
      }
      redirect = null
      continue
    }
    if (['>', '>>', '2>', '2>>', '<'].includes(t.op)) { redirect = t.op; continue }
    if (t.op === '|') { endStage(t.start); continue }
    if (t.op) { endPipeline(t.start); op = t.op; continue }
    if (!stage) stage = { argv: [], from: t.start }
    stage.argv.push(t.word)
  }
  endPipeline(line.length)
  return chains
}

export function wordAt(line, cursor) {
  const before = line.slice(0, cursor)
  let start = 0
  let quote = null
  for (let i = 0; i < before.length; i++) {
    const c = before[i]
    if (quote) { if (c === quote) quote = null; continue }
    if (c === '"' || c === "'") { quote = c; continue }
    if (/[\s|&;><]/.test(c)) start = i + 1
  }
  const head = before.slice(0, start).replace(/\s+$/, '')
  const first = head === '' || /(\||&&|;|\|\|)$/.test(head)
  return { word: before.slice(start), start, first }
}
