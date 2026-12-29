
import { client } from './client.js'

const VAULT_BOOKS = client().read('vault-books')

const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const fmtDate = (d = '') => {
  const [y, m, day] = d.split('-')
  if (!y) return ''
  if (!m) return y
  return day ? `${+day} ${MONTH[+m - 1]} ${y}` : `${MONTH[+m - 1]} ${y}`
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const stem = (doc) => doc.id.split('/').pop().normalize('NFC')

const schoolYear = (date) => {
  if (!date) return ''
  const y = +date.slice(0, 4)
  const m = +(date.slice(5, 7) || 1)
  const from = m >= 9 ? y : y - 1
  return `${from}–${String(from + 1).slice(2)}`
}

const PUBLICATION = { hp: 'Harbour Post', nc: 'Norrhaven Courier' }
const PUBLISHED = new RegExp(`^(${Object.keys(PUBLICATION).join('|')})\\b`, 'i')

function schooling(doc) {
  const path = doc.id
  if (/theory-/.test(path)) return { key: 'art-theory-2011', title: 'Saltmere Art Theory: 2011–12' }
  if (doc.code === 'ERA') return { key: 'nca-design-exchange', title: 'NCA Design: 2017–18', subtitle: 'Exchange, Vossberg Academy' }
  if (/essays/.test(path)) return { key: 'nca-fine-arts-2013', title: 'NCA Fine Arts: 2012–13' }
  if (/fine-arts/.test(path)) return { key: 'nca-fine-arts-2015', title: 'NCA Fine Arts: 2014–15' }
  if (/ba-design/.test(path)) return { key: 'nca-design-2019', title: 'NCA Design: 2018–19' }
  return { key: `schooling-${schoolYear(doc.date)}`, title: `Schooling: ${schoolYear(doc.date)}` }
}

export function bookOf(doc) {
  if (doc.collection === 'vault') { const id = doc.id.split('/')[0]; return { key: `vault-${id}`, title: VAULT_BOOKS[id]?.title ?? id } }
  const s = stem(doc)
  const year = doc.date?.slice(0, 4)
  switch (doc.folder) {
    case 'self':
      if (doc.code === 'CV' || doc.code === 'RES') return { key: `cv-${year || 'nd'}`, title: `CV: ${year || 'undated'}` }
      if (doc.code === 'ABT' || doc.code === 'BIO') return doc.collection === 'business'
        ? { key: 'about-studio', title: 'About & bio: the studio' }
        : { key: `about-${year || 'nd'}`, title: `About & bio: ${year || 'undated'}` }
      if (doc.code === 'CVL') return { key: 'cover-letters', title: 'Cover letters' }
      break
    case 'schooling':
      return schooling(doc)
    case 'applications':
      if (s.startsWith('application-grant')) return { key: `grant-${year}`, title: `Grant applications: ${year}` }
      if (s.startsWith('application-tin-orchard-music-fund')) return { key: 'music-fund', title: 'Saltmere Music Fund: Tin Orchard' }
      if (/^reg-tin|^registration-2015-is-composers-register/.test(s)) return { key: 'register-2015', title: 'Composers\' Register: Tin Orchard, 2015' }
      if (/norrhaven-college/.test(s)) return { key: 'nca-application-2016', title: 'NCA Visual Communication: application, 2016' }
      if (doc.collection === 'opportunities') return { key: 'opportunities', title: 'Opportunities' }
      break
    case 'studio':
      if (doc.id.startsWith('pitch/')) return { key: 'pitch', title: 'Pitch' }
      if (doc.id.startsWith('harbour-start-2025/')) return { key: 'harbour-start-2025', title: 'Harbour Start: 2025' }
      if (doc.id.startsWith('lists/')) return { key: 'business', title: 'Business' }
      return { key: 'studio', title: 'The studio' }
    case 'work':
      if (doc.code === 'LYR') return { key: 'lyrics', title: 'Lyrics: Tin Orchard' }
      if (doc.code === 'NTS') return { key: 'notes', title: 'Notes: 2013–14' }
      if (s.startsWith('write-salt-letters')) return { key: 'salt-letters-2013', title: 'Salt letters: 2013' }
      if (doc.code === 'INF') return { key: 'artwork-texts', title: 'Artwork texts: 2014–16' }
      if (doc.code === 'PRT') return { key: 'portfolio', title: 'Portfolio' }
      if (doc.code === 'PRN') return { key: 'prints', title: 'Prints' }
      if (doc.code === 'MUS') return { key: 'low-weather', title: 'Low Weather: 2019' }
      if (s.startsWith('tin-bio')) return { key: 'tin-bio', title: 'Tin Orchard: bio, 2016' }
      if (s.includes('driftlight-film-nights')) return { key: 'driftlight-2016', title: 'Driftlight Film Nights: 2016' }
      break
    case 'press': {
      const base = s.replace(/-0\d$/, '')
      if (base !== s) return { key: `press-${base}`, title: null }
      break
    }
    case 'reference':
      return { key: 'registry', title: 'Registry', subtitle: 'The card index' }
  }
  return null
}

const CHAPTER = {
  'application-tin-orchard-music-fund-2015-01': 'Application', 'application-tin-orchard-music-fund-2015-02': 'Follow-up',
  'reg-tin-2015-01': 'Register, draft', 'reg-tin-2015-02': 'Register',
  'registration-2015-is-composers-register-tin-orchard': 'Register, filed',
  'tin-bio-en': 'Bio, English', 'tin-bio-is': 'Bio, Icelandic',
  'application-grant-2014-small': 'Small grant', 'application-grant-2014-large': 'Large grant',
  'poster-2016-09-driftlight-film-nights': 'Poster', 'programme-2016-09-driftlight-film-nights': 'Programme',
}

const PRESS = {
  'press-en-low-weather-review-quote': 'Low Weather: a review quote',
}

const part = (title) => /\((\d+)\)\s*$/.exec(title)?.[1]

export function pressTitle(doc) {
  const s = stem(doc)
  if (PRESS[s]) return PRESS[s]
  let t = doc.rawTitle.replace(/\s*\(\d+\)\s*$/, '')
  t = t.replace(PUBLISHED, (m) => PUBLICATION[m.toLowerCase()] ?? m)
  const year = doc.date?.slice(0, 4)
  return year && !t.includes(year) ? `${t}, ${year}` : t
}

const bare = (doc) => {
  const raw = (CHAPTER[stem(doc)] ?? doc.rawTitle).replace(/^!\s*/, '').replace(/_/g, ' ').trim()
  if (CHAPTER[stem(doc)]) return raw
  const k = doc.kind
  if (k && raw.toLowerCase() === k.toLowerCase()) return ''
  if (k && raw.toLowerCase().startsWith(`${k.toLowerCase()}, `)) return raw.slice(k.length + 2)
  return raw
}
const NAMED_KIND = ['REC', 'INV', 'REG', 'TST', 'SKL', 'APP', 'ERA']

export function titleOf(doc) {
  if (doc.folder === 'press') return pressTitle(doc)
  const kind = doc.code === 'RES' || doc.code === 'CV' ? 'CV' : doc.kind
  const name = bare(doc)
  const year = doc.date?.slice(0, 4)
  let t = !name ? (kind || doc.rawTitle) : kind && (doc.rawTitle.toLowerCase().startsWith(`${doc.kind?.toLowerCase()}, `) || NAMED_KIND.includes(doc.code)) && !CHAPTER[stem(doc)] ? `${kind}: ${name}` : name
  if (year && doc.folder !== 'schooling' && !t.includes(year)) t = `${t}${/: | — /.test(t) ? ', ' : ': '}${year}`
  return cap(t)
}

export function chapterOf(doc, book) {
  if (doc.folder === 'press') {
    const n = part(doc.rawTitle) ?? /-0(\d)$/.exec(stem(doc))?.[1]
    return n ? `Part ${n}` : pressTitle(doc)
  }
  if (book.key === 'cover-letters') return cap(doc.collection === 'letters' ? `${doc.rawTitle.toLowerCase()} (template)` : bare(doc))
  const label = cap(bare(doc) || (doc.code === 'RES' || doc.code === 'CV' ? 'CV' : doc.kind || 'Untitled'))
  return /^(cv|about|grant)-/.test(book.key) && doc.date?.length > 4 ? `${label}, ${fmtDate(doc.date)}` : label
}

export const SUBSHELVES = {
  work: [
    { id: 'writing', label: 'Writing' },
    { id: 'lyrics', label: 'Lyrics' },
    { id: 'art-texts', label: 'Art texts' },
    { id: 'portfolio', label: 'Portfolio & prints' },
  ],
}
export function subOf(doc) {
  if (doc.folder !== 'work') return null
  if (['WRI', 'NTS'].includes(doc.code)) return 'writing'
  if (['LYR', 'MUS'].includes(doc.code) || stem(doc).startsWith('tin-bio')) return 'lyrics'
  if (['PRT', 'PRN'].includes(doc.code)) return 'portfolio'
  return 'art-texts'
}

export { schoolYear }
