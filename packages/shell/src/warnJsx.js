const warned = new Set()
export function warnJsx(where, note = '') {
  if (!import.meta.env?.DEV || warned.has(where)) return
  warned.add(where)
  console.warn(`kol-shell: ${where} takes data, not JSX — the Hub draws it (2026-10-24). ${note}`.trim())
}
