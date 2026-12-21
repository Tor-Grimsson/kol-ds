import { VOLUMES, findDoc } from './shelf.js'
import { relatedOf, tagsOfBook } from './library.js'

const linked = new Map()
const bookOfLink = (doc, target) => {
  const path = decodeURI(target.split('#')[0]).replace(/^\/library\//, '/')
  const m = /^\/([^/]+)\/(.+)$/.exec(path)
  if (m) return findDoc(m[1], m[2])?.book
  const stem = path.split('/').pop()
  return VOLUMES.flatMap((v) => v.chapters).find((d) => d.collection === doc.collection && d.id.split('/').pop() === stem)?.book
}
export function linksOf(book) {
  if (linked.has(book.id)) return linked.get(book.id)
  const out = new Set()
  for (const doc of book.chapters) {
    const src = doc.source ?? ''
    for (const m of src.matchAll(/\]\((\/[^)\s]+)\)/g)) out.add(bookOfLink(doc, m[1]))
    for (const m of src.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) if (!/\.(jpe?g|png|webp|gif|svg|pdf)$/i.test(m[1])) out.add(bookOfLink(doc, m[1]))
  }
  out.delete(undefined)
  out.delete(book)
  const list = [...out]
  linked.set(book.id, list)
  return list
}

export function crossRefs(book, { max = 4 } = {}) {
  const to = linksOf(book)
  const from = VOLUMES.filter((v) => v !== book && linksOf(v).includes(book))
  const host = (relatedOf(book) ?? []).map((b) => VOLUMES.find((v) => v.id === b.id)).filter(Boolean)
  const links = [...new Set([...to, ...from, ...host])]
  const own = new Set(tagsOfBook(book).filter((t) => t !== book.shelfLabel))
  const shared = VOLUMES.filter((v) => v !== book && !links.includes(v))
    .map((v) => [v, tagsOfBook(v).filter((t) => own.has(t)).length])
    .filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([v]) => v)
  return [...links, ...shared.slice(0, Math.max(0, max - links.length))]
}
