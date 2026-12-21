
const OPS = ['&&', '||', '>>', '|', ';', '>']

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
      word += line.slice(i + 1, end)
      i = end + 1
      continue
    }
    if (c === '\\' && i + 1 < line.length) { if (word === null) { word = ''; start = i } word += line[i + 1]; i += 2; continue }
    if (/\s/.test(c)) { push(); i++; continue }
    const op = OPS.find((o) => line.startsWith(o, i))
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
    if (stage) { stage.raw = line.slice(stage.from, at).replace(/\s*>>?\s*\S+\s*$/, '').trim(); delete stage.from; pipeline.push(stage) }
    stage = null
  }
  const endPipeline = (at) => { endStage(at); if (pipeline.length) chains.push({ op, pipeline }); pipeline = [] }
  for (const t of tokens) {
    if (redirect) { if (t.word !== undefined && stage) stage.out = { path: t.word, append: redirect === '>>' }; redirect = null; continue }
    if (t.op === '>' || t.op === '>>') { redirect = t.op; continue }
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
  const start = Math.max(before.lastIndexOf(' '), before.lastIndexOf('|'), before.lastIndexOf('&'), before.lastIndexOf(';'), before.lastIndexOf('>')) + 1
  const head = before.slice(0, start).replace(/\s+$/, '')
  const first = head === '' || /(\||&&|;|\|\|)$/.test(head)
  return { word: before.slice(start), start, first }
}
