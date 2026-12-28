const FILES = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true })

/**
 * The pages of Docs, read from this folder in its files' order: a page's address is its file's name without the
 * number. The head of a file holds `title`, and may hold `label` (the rail's name for it), `icon` and `lede`.
 */
export const DOCS = Object.keys(FILES).sort().map((file) => {
  const [, head = '', source] = /^(?:---\n([\s\S]*?)\n---\n)?([\s\S]*)$/.exec(FILES[file])
  const { title, label = title, icon, lede } = Object.fromEntries([...head.matchAll(/^(\w+): (.+)$/gm)].map(([, key, value]) => [key, value]))
  const name = file.slice(2, -3).replace(/^\d+-/, '')
  return { at: `docs/${name}`, href: `/docs/${name}`, name, title, label, icon, lede, source }
})
