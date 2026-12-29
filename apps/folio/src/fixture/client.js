import BUCKET from './data/records/bucket.json'
import ORIGINALS from './data/business/originals.json'
import VAULT_BOOKS from './data/vault/books.json'
import TIMELINE from './data/records/timeline.json'
import OVERRIDES from './overrides.json'
import DUPLICATES from './duplicates.json'
import { COLLABORATIONS, COMPANIES } from './data/business-data.js'
import { TIMELINE_KINDS } from './data/records/index.js'
import SAMPLER from './sampler.md?raw'
import { BRAND_ASSETS } from './brand.js'
import { pictureUrl, withPictures } from './pictures.js'

const FILES_KEY = 'folio-fixture-files'
const META_KEY = 'folio-fixture-meta'
const load = (k) => { try { return JSON.parse(localStorage.getItem(k) ?? '{}') } catch { return {} } }
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {   } }

const table = (head, rows) => [head, head.map(() => '---'), ...rows].map((r) => `| ${r.join(' | ')} |`).join('\n')
const LISTS = {
  'data/business/lists/companies.md': `# Companies\n\nThe companies the studio has been.\n\n${table(['Name', 'Role', 'Years', 'Status'], COMPANIES.map((r) => [r.name, r.role, r.years, r.status]))}\n`,
  'data/business/lists/clients.md': `# Clients\n\nEvery client, newest first.\n\n${table(['Client', 'Work', 'Year'], COLLABORATIONS.map((r) => [r.client, r.type, r.year]))}\n`,
}

const SHIPPED = Object.fromEntries(Object.entries({
  ...import.meta.glob('./data/**/*.md', { query: '?raw', import: 'default', eager: true }),
  ...import.meta.glob('./data/documents/new/*.{txt,js,jsx,ts,json,css,html,py,sh,yaml}', { query: '?raw', import: 'default', eager: true }),
}).map(([k, v]) => [k.replace(/^\.\//, ''), withPictures(v)]).concat([['data/documents/studio-2026-11-05-en-markdown-sampler.md', withPictures(SAMPLER)], ...Object.entries(LISTS)]))
const files = { ...SHIPPED, ...load(FILES_KEY) }
const meta = { ...OVERRIDES, ...load(META_KEY) }
const persist = () => {
  keep(FILES_KEY, Object.fromEntries(Object.entries(files).filter(([k, v]) => SHIPPED[k] !== v)))
  keep(META_KEY, meta)
}

const BUCKETS = [
  { id: 'private', label: 'Private', note: 'The studio\'s own files, files.ferrow.example', host: 'files.ferrow.example', upload: 2 },
  { id: 'media', label: 'Media', note: 'Pictures for the site, media.ferrow.example', host: 'media.ferrow.example', upload: 1 },
  { id: 'site', label: 'Website', note: 'The website\'s files, ferrow.example', host: 'ferrow.example' },
]
const uploads = {}

const withUrls = (folder) => ({ ...folder, files: folder.files.map((f) => ({ ...f, url: pictureUrl(f.key) })) })

const INDEXES = {
  bucket: { ...BUCKET, folders: [...BUCKET.folders.map(withUrls), BRAND_ASSETS] },
  originals: ORIGINALS,
  'vault-books': VAULT_BOOKS,
  duplicates: DUPLICATES,
  timeline: TIMELINE,
  'timeline-kinds': TIMELINE_KINDS,
  twins: [['founder/archive/docs-tin/tin-bio-en', 'founder/archive/docs-tin/tin-bio-is']],
  buckets: BUCKETS,
  signin: 'https://ferrow.example/signin',
}

const slugOf = (s) => String(s || 'untitled').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/\.\w+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'untitled'
const NEW = 'data/documents/new/'
const idOf = (file) => `new/${file.slice(NEW.length).replace(/\.md$/, '')}`
const keyOfMeta = (fields) => Object.fromEntries(Object.entries(fields).filter(([k, v]) => ['title', 'shelf', 'book'].includes(k) && String(v ?? '').trim()))

export const fixtureClient = {
  list(bucket) {
    if (!bucket) return files
    return Promise.resolve(uploads[bucket] ?? [])
  },
  read: (name) => INDEXES[name],
  async save({ file, source }) {
    if (!(file in files)) throw new Error('not a library file')
    files[file] = source; persist()
    return { ok: true }
  },
  async create({ name, title, shelf, book, source, ext = 'md' }) {
    const slug = slugOf(name || title)
    let free = slug
    for (let i = 2; `${NEW}${free}.${ext}` in files; i++) free = `${slug}-${i}`
    const file = `${NEW}${free}.${ext}`
    files[file] = typeof source === 'string' ? source : ''
    const id = idOf(file)
    meta[`documents/${id}`] = keyOfMeta({ title, shelf, book })
    persist()
    return { ok: true, collection: 'documents', id, file }
  },
  async convert({ file, ext, source }) {
    if (!file.startsWith(NEW)) throw new Error('not a document written here')
    const to = file.replace(/\.\w+$/, `.${ext}`)
    if (to in files) throw new Error(`${to.split('/').pop()} exists`)
    delete files[file]; files[to] = source
    const oldKey = `documents/${idOf(file)}`, id = idOf(to)
    if (meta[oldKey]) { meta[`documents/${id}`] = meta[oldKey]; delete meta[oldKey] }
    persist()
    return { ok: true, collection: 'documents', id, file: to }
  },
  meta(fields) {
    if (!fields) return meta
    const { key, ...rest } = fields
    const kept = keyOfMeta(rest)
    if (Object.keys(kept).length) meta[key] = kept; else delete meta[key]
    persist()
    return Promise.resolve({ ok: true })
  },
  async upload({ bucket, name, source, type }) {
    const url = URL.createObjectURL(new Blob([source], { type }))
    ;(uploads[bucket] ??= []).push({ key: name, name, url, bucket })
    return { url }
  },
  assetUrl: pictureUrl,
  async check({ ext, source }) {
    const problems = []
    if (ext === 'json') try { JSON.parse(source) } catch (e) { problems.push({ from: 0, to: Math.min(1, source.length), message: e.message, severity: 'error' }) }
    let at = 0
    for (const l of source.split('\n')) { const m = /[ \t]+$/.exec(l); if (m) problems.push({ from: at + m.index, to: at + l.length, message: 'Trailing whitespace', severity: 'warning' }); at += l.length + 1 }
    return { problems }
  },
}
