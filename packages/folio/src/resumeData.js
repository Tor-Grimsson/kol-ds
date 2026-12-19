import { parseDocument } from 'yaml'
import { KIT_PAGE_IDS, TREATMENTS } from '@kolkrabbi/kol-resume'
import { DOCS } from './shelf.js'
import { client } from './client.js'
import { resumeOf } from './resume.js'

const FM = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/
const split = (raw = '') => { const m = FM.exec(raw); return { head: parseDocument(m?.[1] ?? '{}'), body: m ? m[2] : raw } }
const join = (head, body) => `---\n${head.toString({ lineWidth: 0 })}---\n\n${body.trim()}\n`

const ON_SHELF = DOCS.filter((d) => d.shelf === 'resume')
export const RESUME = resumeOf(ON_SHELF)
export const STATUS = { draft: 'Draft', sent: 'Sent', interview: 'Interview', offer: 'Offer', closed: 'Closed' }
const FIELDS = new Set(['title', 'company', 'role', 'ad', 'language', 'treatment', 'parts', 'status', 'due', 'sent', 'pdf'])

const own = new Map()
const heard = new Set()
const tell = () => heard.forEach((f) => f())
export const onApplications = (f) => { heard.add(f); return () => heard.delete(f) }

const kindOf = (slug) => TREATMENTS.find((t) => t.slug === slug) ?? TREATMENTS.find((t) => t.slug === 'kit-a4')
const appOf = ({ key, file, source }) => {
  const a = split(source).head.toJSON() ?? {}
  return {
    ...a, key, file, source,
    company: a.company ?? '', role: a.role ?? '', language: a.language === 'is' ? 'is' : 'en',
    treatment: kindOf(a.treatment).slug,
    parts: Array.isArray(a.parts) ? KIT_PAGE_IDS.filter((id) => a.parts.includes(id)) : KIT_PAGE_IDS,
    status: STATUS[a.status] ? a.status : 'draft',
  }
}
const isApp = (source) => /^resume:\s*application\s*$/m.test(split(source).head.toString())

/** every application on the Resume shelf, with the ones made or changed here since the page loaded */
export function applications() {
  const all = new Map(ON_SHELF.filter((d) => isApp(d.source)).map((d) => [d.key, { key: d.key, file: d.file, source: d.source }]))
  own.forEach((v, k) => all.set(k, v))
  return [...all.values()].map(appOf)
}
export const letterOf = (a) => ({ [a.file || a.key]: a.source })
/** the letters an application can start from: the shelf's letters and the applications */
export const starts = () => [
  ...ON_SHELF.filter((d) => /^resume:\s*letter\s*$/m.test(split(d.source).head.toString())).map((d) => ({ value: d.key, label: split(d.source).head.get('label') ?? d.title ?? 'Letter', source: d.source })),
  ...applications().map((a) => ({ value: a.key, label: `${a.company}, ${a.role}`, source: a.source })),
]

/** writes go through the host's client; a host with no `save` and `create` only reads */
export const canWrite = () => Boolean(client()?.save && client()?.create)

export async function createApplication({ from, set }) {
  const { company, role } = set
  if (!String(company ?? '').trim() || !String(role ?? '').trim()) throw new Error('A company and a role.')
  const letter = split(starts().find((s) => s.value === from)?.source ?? '')
  const now = new Date()
  const when = (lang) => `${RESUME.person.BIO.currentCity ?? ''}${RESUME.person.BIO.currentCity ? ', ' : ''}${new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(now)}`
  const head = parseDocument('{}')
  head.contents.flow = false
  const put = (k, v) => { if (v != null && v !== '') head.set(k, v) }
  put('title', `${company.trim()}, ${role.trim()}`); put('resume', 'application')
  for (const k of ['company', 'role', 'ad']) put(k, String(set[k] ?? '').trim())
  put('language', set.language === 'is' ? 'is' : 'en'); put('treatment', set.treatment || 'kit-a4')
  if (Array.isArray(set.parts)) put('parts', set.parts)
  put('status', 'draft'); put('due', set.due)
  put('date', when('en-GB')); put('date_is', when('is-IS'))
  for (const k of ['recipient', 'recipient_is', 'signoff', 'signoff_is', 'body_is']) if (letter.head.has(k)) head.set(k, letter.head.get(k))
  const source = join(head, letter.body)
  const made = await client().create({ name: `${now.toISOString().slice(0, 7)}-${company}`, title: `${company.trim()}, ${role.trim()}`, shelf: 'resume', source })
  const key = `${made.collection}/${made.id}`
  own.set(key, { key, file: made.file, source })
  tell()
  return key
}

export async function updateApplication(a, set) {
  const { head, body } = split(a.source)
  for (const [k, v] of Object.entries(set)) { if (!FIELDS.has(k)) continue; if (v === '' || v == null) head.delete(k); else head.set(k, v) }
  if (set.company || set.role) head.set('title', `${head.get('company')}, ${head.get('role')}`)
  const source = join(head, body)
  await client().save({ file: a.file, source })
  own.set(a.key, { key: a.key, file: a.file, source })
  tell()
}

const slug = (s) => String(s ?? '').toLowerCase().replace(/ð/g, 'd').replace(/þ/g, 'th').replace(/æ/g, 'ae').normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const name = (...parts) => `${parts.map(slug).filter(Boolean).join('-')}.pdf`
export const pdfName = (a) => name(RESUME.person.BIO.displayName, a.company, a.role, a.key.split('/').pop().slice(0, 7))
export const treatmentPdfName = (t, { lang, role, company }) => name(RESUME.person.BIO.displayName, company || t.slug, role, lang === 'is' ? 'icelandic' : '')
