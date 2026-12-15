export function defaultBody(code) {
  const m = code.match(/export default function\s*\w*\s*\([^)]*\)\s*\{/) || code.match(/export default function\s*\w*\s*\(\{[\s\S]*?\}\)\s*\{/)
  if (!m) return ''
  let i = m.index + m[0].length, depth = 1
  for (; i < code.length && depth; i++) { if (code[i] === '{') depth++; else if (code[i] === '}') depth--; }
  return code.slice(m.index + m[0].length, i - 1)
}
export function stackedReturns(name, code) {
  const strip = code.replace(/\/\*[\s\S]*?\*\/|(?<![:\w])\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\}/g, '')
  const parts = {}
  for (const p of strip.split(/^(?=(?:export )?(?:default )?(?:function|const) )/m)) {
    const m = p.match(/^(?:export )?(?:function|const) (\w+)/)
    if (m) parts[m[1]] = p
  }
  const mapped = new RegExp(`\\.map\\([^]*?<${name}(?![\\w.])`)
  const drawn = (body, path) => (/\breturn\b/.test(body) ? body.split(/\breturn\b/).slice(1) : [body]).map((seg) => {
    let n = 0
    for (const [, tag] of seg.matchAll(/<([A-Z]\w*)(?![\w.])/g)) {
      if (tag === name) n++
      else if (parts[tag] && !path.includes(tag)) n += Math.max(0, ...drawn(parts[tag], [...path, tag]))
    }
    return mapped.test(seg) ? Math.max(n, 2) : n
  })
  return drawn(defaultBody(strip), []).filter((n) => n > 1)
}
