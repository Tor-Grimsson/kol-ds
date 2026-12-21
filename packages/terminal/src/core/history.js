
const SECRET = /^\s*(login|passwd|password)\s+\S/i

export function createHistory(store, key = 'kol-cli-history', max = 500) {
  const load = () => { try { const a = JSON.parse(store?.getItem(key) || '[]'); return Array.isArray(a) ? a : [] } catch { return [] } }
  let lines = load()
  const save = () => { try { store?.setItem(key, JSON.stringify(lines)) } catch { } }
  return {
    list: () => lines,
    push(line, { secret = false } = {}) {
      const t = line.trim()
      if (!t || secret || SECRET.test(t) || lines[0] === t) return
      lines = [t, ...lines].slice(0, max)
      save()
    },
    search(text, from = 0) {
      if (!text) return -1
      for (let i = Math.max(0, from); i < lines.length; i++) if (lines[i].includes(text)) return i
      return -1
    },
    clear() { lines = []; save() },
  }
}

export function complete(word, candidates) {
  const hits = [...new Set(candidates)].filter((c) => c.startsWith(word)).sort()
  if (!hits.length) return { common: word, hits }
  let common = hits[0]
  for (const h of hits) while (!h.startsWith(common)) common = common.slice(0, -1)
  return { common, hits }
}
