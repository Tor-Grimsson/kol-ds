export const SUBJECTS = [
  { tag: 'Pellam Ferries', kind: 'Client' },
  { tag: 'Corvid Press', kind: 'Client' },
  { tag: 'Ostrand Bakery', kind: 'Client' },
  { tag: 'Nimbus Tools', kind: 'Client' },
  { tag: 'Harrowgate Library', kind: 'Client' },
  { tag: 'Tin Orchard', kind: 'Band' },
  { tag: 'Low Weather', kind: 'Band' },
  { tag: 'Juno Aske', kind: 'Person' },
  { tag: 'Bram Tolley', kind: 'Person' },
  { tag: 'Ines Kalla', kind: 'Person' },
  { tag: 'NCA', kind: 'Place', also: ['Norrhaven College of Art'] },
  { tag: 'Vossberg', kind: 'Place', also: ['Vossberg Academy', 'Akademie Vossberg'] },
  { tag: 'Saltmere', kind: 'Place' },
  { tag: 'The Lamp House', kind: 'Place', also: ['Lamp House'] },
]

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const MATCHERS = SUBJECTS.map((s) => ({ ...s, re: new RegExp(`(^|[^\\p{L}])(${[s.tag, ...(s.also ?? [])].map(escape).join('|')})(?=[^\\p{L}]|$)`, 'iu') }))

/** the subject tags a text names */
export const subjectsOf = (text = '') => MATCHERS.filter((m) => m.re.test(text)).map((m) => m.tag)

/** a tag's address: its name, lower-case, spaces as hyphens */
export const tagSlug = (tag) => tag.toLowerCase().normalize('NFC').replace(/\s+/g, '-')
