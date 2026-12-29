import { BOOKS, DOCS as LIB_DOCS, SHELVES, SUBSHELVES, keyOf, findDoc as findLibDoc } from './library.js'
import { client } from './client.js'
import { PATTERNS } from './parts.jsx'
import { embeds } from './Media.jsx'
import { formTargets } from '@kolkrabbi/kol-framework'
export { SHELVES, SUBSHELVES, keyOf }

const COLOURWAYS = [
  { bg: '#a9c3d9', ink: '#354e66', band: '#eeeadc', paper: '#eeeadc', field: '#7ba8cf' },
  { bg: '#d9806b', ink: '#4c302b', band: '#e9a1a3', paper: '#eeeadc', field: '#d98657' },
  { bg: '#e9cb7e', ink: '#51543a', band: '#eeeadc', paper: '#eeeadc', field: '#ddb969' },
  { bg: '#c5b7d5', ink: '#453a55', band: '#e5d9e8', paper: '#eeeadc', field: '#ada5cf' },
  { bg: '#9ebaa5', ink: '#304c3e', band: '#dae2cd', paper: '#eeeadc', field: '#789d8c' },
  { bg: '#deb7bc', ink: '#623b43', band: '#eeddd6', paper: '#eeeadc', field: '#bf8996' },
]

const hash = (s) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 2166136261)
const coverOf = (key) => {
  const h = hash(key)
  return { pattern: PATTERNS[h % 6], colours: COLOURWAYS[Math.floor(h / 6) % 6] }
}

const splitTitle = (t) => {
  const m = /\s+[—–]\s+|:\s+|\s+(?=\()/.exec(t)
  return m && m.index > 0 ? [t.slice(0, m.index), t.slice(m.index + m[0].length)] : [t, '']
}
const titleSize = (t) => (t.length > 30 ? 15 : t.length > 18 ? 19 : 25.702)

const IMAGE = /\.(jpe?g|png|webp)$/i
export const urlOf = (f) => f.url || client().assetUrl(f.key)

export const DOCS = LIB_DOCS.map((d) => ({ ...d, href: `/${d.collection}/${d.id}` }))
const BY_KEY = Object.fromEntries(DOCS.map((d) => [d.key, d]))
export const docByKey = (key) => BY_KEY[key]

export const VOLUMES = BOOKS.map((b) => {
  const chapters = b.chapters.map((d) => BY_KEY[d.key])
  const first = chapters[0]
  const [coverTitle, sub] = splitTitle(b.title)
  const coverSub = b.ruleSubtitle ? [sub, b.ruleSubtitle].filter(Boolean).join(', ') : sub
  const img = b.originals.find((f) => IMAGE.test(f.key))
  const cover = coverOf(b.id)
  const book = {
    ...b,
    coverTitle,
    subtitle: coverSub,
    titleSize: titleSize(coverTitle),
    series: b.shelfLabel.toUpperCase(),
    ...cover,
    bg: cover.colours.bg,
    ink: cover.colours.ink,
    chapters,
    image: img ? urlOf(img) : null,
    href: first.href,
    mono: b.code === 'CV' || b.code === 'RES',
  }
  book.foot = chapters.length > 1 ? [...b.callParts.slice(0, 2), `${chapters.length} CHAPTERS`].join('\u2003') : b.call
  chapters.forEach((d) => { d.book = book })
  b.hidden.forEach((h) => { BY_KEY[h.key].book = book })
  return book
})

export const findDoc = (collection, id) => {
  const doc = findLibDoc(collection, id)
  return doc ? BY_KEY[doc.key] : undefined
}

export function bodyOf(doc) {
  const linkTo = (target) => {
    const stem = target.split('#')[0].split('/').pop()
    return DOCS.find((d) => d.collection === doc.collection && d.id.split('/').pop() === stem)?.href
  }
  return formTargets(embeds((doc.source ?? '')
    .replace(/^---\n[\s\S]*?\n---\n?/, '')
    .replace(/^\s*# .*\n/, ''), urlOf), (target, label) => {
    const text = label ?? target.split('/').pop()
    const href = linkTo(target)
    return href ? `[${text}](${href})` : text
  })
}
