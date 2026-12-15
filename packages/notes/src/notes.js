import { joinFrontmatter, parseFrontmatter } from '@kolkrabbi/kol-markdown'

const today = () => new Date().toISOString().slice(0, 10)

/** The body a new note starts from. */
export const starterBody = (title) => joinFrontmatter([['title', title], ['date', today()], ['tags', []]], `\n# ${title}\n\n`)

/** THE BLANK NOTE (apps review 2026-09-29 — the user: *"you open it and start writing, then you decide
 * what you want to do with it"*). The `open` value that means "a new note, not saved yet", and the
 * body it starts from: the frontmatter fields, empty, and nothing else. */
export const NEW_NOTE = '+new'
export const blankBody = () => joinFrontmatter([['title', ''], ['date', today()], ['tags', []]], '\n')

/** The row's title, read off the body: frontmatter `title`, else the first heading, else the fallback. */
export function titleOf(body, fallback = 'Untitled') {
  const fm = parseFrontmatter(body ?? '')
  const t = typeof fm.title === 'string' ? fm.title.trim().replace(/^(["'])(.*)\1$/, '$2') : ''
  if (t) return t
  const h = /^#{1,6}\s+(.+)$/m.exec(String(body ?? '').replace(/^---[\s\S]*?---/, ''))
  return h ? h[1].trim() : fallback
}

/** The body's frontmatter `tags`, lower-cased. */
export function tagsOf(body) {
  const t = parseFrontmatter(body ?? '').tags
  return (Array.isArray(t) ? t : []).map((x) => String(x).trim().toLowerCase()).filter(Boolean)
}

export const previewOf = (raw = '') => raw
  .replace(/^---[\s\S]*?---/, '')
  .replace(/^#{1,6}\s+/gm, '')
  .replace(/\*\*|__|[*_`>]/g, '')
  .replace(/^\s*[-+]\s+/gm, '• ')
  .replace(/\|/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, 180)

export const slugFor = (title) => {
  const base = (title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return base ? `${base}-${Date.now().toString(36).slice(-4)}` : `note-${Date.now().toString(36)}`
}
