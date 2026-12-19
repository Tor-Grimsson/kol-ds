
import { SEED_NOTES } from './seed.js'

let notes = new Map()

const ago = (minutes) => new Date(Date.now() - minutes * 60_000).toISOString()
const now = () => new Date().toISOString()
const copy = (v) => structuredClone(v)

export function reset() {
  notes = new Map(SEED_NOTES.map((n) => [n.slug, { slug: n.slug, title: n.title, body: n.body, favourite: !!n.favourite, updated_at: ago(n.minutesAgo) }]))
}
reset()

const byNewest = (a, b) => b.updated_at.localeCompare(a.updated_at)

export const listNotes = () => [...notes.values()].sort(byNewest)
  .map(({ slug, title, body, favourite, updated_at }) => ({ slug, title, preview: body.slice(0, 240), favourite, updated_at }))
export function loadNote(slug) {
  const n = notes.get(slug)
  if (!n) throw new Error('No such note.')
  return copy(n)
}
export function saveNote({ slug, title, body, favourite }) {
  if (!slug) throw new Error('A note needs a slug.')
  const was = notes.get(slug)
  const row = { slug, title: title ?? was?.title ?? '', body: body ?? was?.body ?? '', favourite: favourite ?? was?.favourite ?? false, updated_at: now() }
  notes.set(slug, row)
  return { slug, updated_at: row.updated_at }
}
export function deleteNote(slug) {
  if (!notes.delete(slug)) throw new Error('No such note.')
  return { ok: true }
}
