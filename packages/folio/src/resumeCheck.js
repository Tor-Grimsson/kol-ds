import { client } from './client.js'

const MONTHS = [['jan'], ['feb'], ['mar'], ['apr'], ['ma'], ['jún', 'jun'], ['júl', 'jul'], ['ág', 'aug'], ['sep'], ['okt', 'oct'], ['nóv', 'nov'], ['des', 'dec']]
const KENNITALA = /(?<![\d+])(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])\d{2}[-– ]?\d{4}(?!\d)/

function birthDay(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso instanceof Date ? iso.toISOString() : String(iso ?? ''))
  if (!m) return null
  const [, y, mo, d] = m
  const day = `0?${+d}`, month = `0?${+mo}`, word = `(?:${MONTHS[+mo - 1].join('|')})\\p{L}*\\.?`
  return new RegExp(`(?<!\\d)(?:${y}[-./ ]${month}[-./ ]${day}|${day}[-./ ]+${month}[-./ ]+(?:${y}|${y.slice(2)})|${day}(?:\\.|st|nd|rd|th)? ${word},? ${y}|${word} ${day}(?:st|nd|rd|th)?,? ${y})(?!\\d)`, 'iu')
}
function home(street) {
  const m = /^(\p{L}{4,})\s+(\d+)/u.exec(String(street ?? ''))
  return m ? new RegExp(`${m[1].slice(0, -1)}\\p{L}*\\s+${m[2]}(?!\\d)`, 'iu') : null
}

export function readFaults({ text, secrets }) {
  const out = []
  for (const left of new Set(text.match(/\[[^\]\n]{1,40}\]/g) ?? [])) out.push(`${left} is still in the text.`)
  if (KENNITALA.test(text)) out.push(`There is a kennitala in the text: ${KENNITALA.exec(text)[0]}.`)
  const b = birthDay(secrets.birthDate)
  if (b?.test(text)) out.push(`Your birth date is in the text: ${b.exec(text)[0]}.`)
  const h = home(secrets.street)
  if (h?.test(text)) out.push(`Your home address is in the text: ${h.exec(text)[0]}.`)
  return out
}

export function missingIcelandic({ kind, parts, letter, person, records }) {
  const out = []
  const need = (what, o, keys) => {
    const none = keys.filter((k) => o?.[k] != null && String(o[k]).length && (o[`${k}_is`] == null || !String(o[`${k}_is`]).length))
    if (none.length) out.push(`No Icelandic for ${what}: ${none.join(', ')}.`)
  }
  const has = (id) => (kind === 'kit' ? parts.includes(id) : id === 'resume')
  if (has('cover') || has('resume')) need('the bio', person.BIO, has('resume') ? ['role', 'bio', 'tagline'] : ['role'])
  if (has('resume')) {
    person.SKILLS.forEach((g) => need(`the skills under ${g.group}`, g, ['group', 'items']))
    person.LANGUAGES.forEach((l) => need(`the language ${l.language}`, l, ['language', 'level']))
    records.WORK.forEach((w) => need(`the job at ${w.org}`, w, ['title', 'location', 'bullets']))
    records.EDUCATION.filter((e) => e.cv !== false).forEach((e) => need(`the studies at ${e.org}`, e, ['title', 'field', 'degree']))
  }
  if (has('letter') && letter) need('the letter', letter, ['date', 'recipient', 'signoff', 'body'])
  return out
}

export function unaddressed({ parts, kind, letter, role, company }) {
  if (kind !== 'kit' || !parts.includes('letter') || !letter) return []
  const words = JSON.stringify(letter)
  return [['[Role]', role, 'role'], ['[Company]', company, 'company']]
    .filter(([mark, value]) => words.includes(mark) && !String(value ?? '').trim())
    .map(([mark, , what]) => `${mark} has nothing to fill it: the letter has no ${what}.`)
}

/** the host's `links(urls)` answers `{ offline, links: [{ url, dead, why }] }`; a host without it checks no links */
export async function deadLinks(urls) {
  if (!urls.length || !client()?.links) return []
  const r = await client().links(urls).catch(() => null)
  if (!r) return ['The links could not be checked.']
  if (r.offline) return ['The links could not be checked: no connection.']
  return r.links.filter((l) => l.dead).map((l) => `Dead link: ${l.url} (${l.why}).`)
}
