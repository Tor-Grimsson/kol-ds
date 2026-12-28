/** The rows with every typed word in their label, hint, group or body; a label that starts with the words comes first. */
export const matchRows = (rows, query) => {
  const text = query.trim().toLowerCase()
  const words = text.split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return rows
    .filter((r) => { const all = [r.label, r.hint, r.group, r.about].filter(Boolean).join(' ').toLowerCase(); return words.every((w) => all.includes(w)) })
    .sort((a, b) => b.label.toLowerCase().startsWith(text) - a.label.toLowerCase().startsWith(text))
}
