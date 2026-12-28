const WORDS = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT', 'AND', 'OR', 'NOT', 'AS', 'DESC', 'JOIN', 'ON', 'DISTINCT', 'BETWEEN', 'LIKE', 'IS NULL', 'count(*)', 'avg()', 'min()', 'max()', 'sum()']

/** What the editor completes: every column with its type, every table, then the SQL words. */
export const completionsOf = (tables) => {
  const seen = new Set()
  const columns = tables.flatMap((t) => t.columns).filter((c) => !seen.has(c.name) && seen.add(c.name))
  return [
    ...columns.map((c) => ({ label: c.name, detail: String(c.type).toLowerCase(), boost: 2 })),
    ...tables.map((t) => ({ label: t.name, detail: 'table', boost: 1 })),
    ...WORDS.map((label) => ({ label })),
  ]
}

/** Whether the list opens by itself at the end of this text: after a comma, or a space after SELECT, FROM, WHERE or BY. */
export const opensList = (before) => /(?:,\s*|\b(?:SELECT|FROM|WHERE|BY)\s+)$/i.test(before)
