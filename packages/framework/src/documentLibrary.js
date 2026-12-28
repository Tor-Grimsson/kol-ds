import documentTabs from './documentTabs.js'

export const KINDS = {
  application: 'Application', invitation: 'Invitation', recommendation: 'Recommendation', registration: 'Registration',
  artwork: 'Artwork', comment: 'Comment', pamphlet: 'Pamphlet', poster: 'Poster', programme: 'Programme', catalogue: 'Catalogue',
  about: 'About', cover: 'Cover letter', resume: 'Resume', cv: 'CV', testimonial: 'Testimonial', skills: 'Skills',
  erasmus: 'Erasmus', thesis: 'Thesis', press: 'Press', info: 'Info', lyrics: 'Lyrics', write: 'Writing',
}
export const LANGS = ['is', 'en', 'de']

const stemOf = (k) => k.split('/').pop().replace(/\.[^.]+$/, '')
const words = (s) => s.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()

export function matchOriginals(row, files, { langs = LANGS } = {}) {
  const bare = (s) => s.split('-').filter((t) => !langs.includes(t)).join('-')
  const named = /([\w.-]+\.(?:pdf|jpe?g|png|webp|svg|docx?))/i.exec(/^description:.*$/m.exec(row.source)?.[0] ?? '')?.[1]
  const inFolder = files.filter((f) => (row.folder ? f.key.startsWith(`${row.folder}/`) : !f.key.includes('/')))
  const original = inFolder.find((f) => f.key === (row.folder ? `${row.folder}/${named}` : named))
  if (original) return [original, ...inFolder.filter((f) => f !== original && (stemOf(f.key).startsWith(stemOf(original.key)) || bare(stemOf(f.key)) === bare(stemOf(original.key))))]
  return inFolder.filter((f) => bare(stemOf(f.key)) === bare(row.stem))
}

export function kindAndTitle(stem, title, { kinds = KINDS, langs = LANGS } = {}) {
  const first = stem.split(/[-_ ]/)[0].toLowerCase()
  const kind = (kinds && kinds[first]) || ''
  const fromName = title === stem || title === words(stem) || title.toLowerCase() === words(stem).toLowerCase()
  let t = fromName
    ? words(stem.split('-').filter((x, i) => !(i === 0 && kind) && !(first === 'cover' && x === 'letter') && !langs.includes(x) && !/^\d{4}$/.test(x) && !/^\d{2}$/.test(x)).join('-'))
    : title.replace(/\s+—\s+\d{4}-\d{2}-\d{2}/, '').replace(/,\s*\d{4}(?=$|\s\()/, '').replace(/\s+—\s+\d{4}$/, '')
  const lead = kind && !fromName && /^(.+?)\s+—\s+/.exec(t)
  if (lead && lead[1].toLowerCase() === kind.toLowerCase()) t = t.slice(lead[0].length)
  if (fromName) t = t.replace(/^[a-z]/, (c) => c.toUpperCase())
  return { kind, title: t || kind }
}

export default function documentLibrary(modules = {}, { base = '', root = '', files = [], match = matchOriginals, kinds = {}, langs = LANGS, label } = {}) {
  const kindMap = kinds === false ? false : { ...KINDS, ...kinds }
  const tokens = (s) => s.split('-').filter((t) => langs.includes(t))
  const rows = documentTabs(modules, { root }).filter((r) => !/(^|\/)INDEX\.md$/.test(r.file)).map((r) => {
    const id = (root && r.file.startsWith(root) ? r.file.slice(root.length) : r.file).replace(/^\.?\//, '').replace(/\.md$/i, '')
    const folder = id.includes('/') ? id.slice(0, id.lastIndexOf('/')) : ''
    const stem = id.split('/').pop()
    const own = match({ ...r, id, folder, stem }, files, { langs })
    const fm = (k) => new RegExp(`^${k}:\\s*["']?([^"'\\n]+)`, 'm').exec(r.source)?.[1]?.trim()
    const lang = fm('lang')?.split(/[-,\s]+/).filter(Boolean)
      ?? (tokens(stem).length ? tokens(stem) : [...new Set(own.flatMap((f) => tokens(stemOf(f.key))))])
    return {
      ...r,
      id,
      to: `${base ? `/${base}` : ''}/${id}`,
      folder,
      date: /^date:\s*["']?(\d{4}(?:-\d{2}){0,2})/m.exec(r.source)?.[1] ?? /-(\d{4}(?:-\d{2}){0,2})(?=-|$)/.exec(stem)?.[1] ?? '',
      lang: lang.map((t) => t.toUpperCase()).join(', '),
      ...kindAndTitle(stem, r.title, { kinds: kindMap, langs }),
      files: own,
    }
  })
  const folders = [...new Set(rows.map((r) => r.folder))].map((id) => {
    const in_ = rows.filter((r) => r.folder === id)
    return { id, label: label ? label(id, in_) : (in_[0].group || base) }
  })
  return { rows, folders, pages: folders.map((f) => ({ to: `${base ? `/${base}` : ''}${f.id ? `/${f.id}` : ''}`, label: f.label })) }
}

export const libraryLinks = (library) => (url) => {
  if (/^https?:|^mailto:|^#/.test(url)) return url
  const stem = url.replace(/\|.*$/, '').replace(/\.md(#.*)?$/, '').split('/').pop()
  return library.rows.find((r) => r.id.split('/').pop() === stem)?.to ?? url
}
