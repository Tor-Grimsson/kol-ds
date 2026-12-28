/**
 * parseQuery: the query box's language, read into data the ranker and the UI both use.
 *
 *   button                 a text term
 *   "exact phrase"         a text term, never read as a filter
 *   -legacy                a text term that must NOT match
 *   tag:layout  #layout    a filter on a facet (tag · kind · space · category, and their aliases)
 *   in:docs  is:component  aliases for space: and kind:
 *   -tag:draft             an excluded facet value
 *   after:2026-09-01       a date bound (before: too), compared as ISO strings
 *   atom                   a SMART term: a bare word that names a facet value in the index
 *                          (`atom` → category: Atoms) becomes that filter; quote it to search the text
 *
 * An index made with `fields` (`{ shelf: 'shelf' }`) adds its own prefixes: `shelf:knowledge`.
 *
 * A prefix's value may be a comparison with a number or a date: `rating:>1800`, `>=`, `<`, `<=`, `rating:1800..2000` (both ends
 * in). It goes in `compare`, `{ rating: [{ op: '>', value: '1800', negate: false }] }`, a range as `{ op: '..', value, to }`, and
 * not in `filters`; `compares(value, comparison)` answers it. Quoted, it is a plain value: `tag:">5"`.
 *
 * Every token is kept with how it was read (`tokens`), so a UI can show the reading back as chips.
 */
import { norm, singular } from './text.js'

export const FIELD_ALIASES = {
  tag: 'tags', tags: 'tags', '#': 'tags',
  kind: 'kind', is: 'kind', type: 'kind',
  space: 'space', in: 'space',
  category: 'category', cat: 'category',
}

const TOKEN = /(-?)(?:([a-z][a-z0-9_-]*):)?(?:"([^"]*)"|(#?[^\s"]+))/gi

const BOUND = /^(>=|<=|>|<)(-?\d\S*)$/
const RANGE = /^(-?\d\S*?)\.\.(-?\d\S*)$/
const DATE = /^\d{4}-\d\d/
const YEAR_OR_DATE = /^\d{4}(-\d\d|$)/

const comparisonOf = (text = '', negate) => {
  const bound = BOUND.exec(text)
  if (bound) return { op: bound[1], value: bound[2], negate }
  const range = RANGE.exec(text)
  return range ? { op: '..', value: range[1], to: range[2], negate } : null
}

const orderOf = (have, bound) => {
  if (have === '' || have == null) return NaN
  const a = Number(have), b = Number(bound)
  if (!Number.isNaN(a) && !Number.isNaN(b)) return a - b
  const text = String(have)
  if (!DATE.test(text) || !YEAR_OR_DATE.test(bound)) return NaN
  const cut = text.slice(0, bound.length)
  return cut < bound ? -1 : cut > bound ? 1 : 0
}

/** Whether a number or an ISO date passes one of `parseQuery`'s comparisons. A date is read as far as the bound is written. */
export function compares(have, { op, value, to, negate }) {
  const at = orderOf(have, value)
  const passes = op === '>' ? at > 0 : op === '>=' ? at >= 0 : op === '<' ? at < 0 : op === '<=' ? at <= 0 : at >= 0 && orderOf(have, to) <= 0
  return passes !== !!negate
}

export function parseQuery(input = '', index = null) {
  const out = { input, terms: [], filters: {}, exclude: {}, compare: {}, date: {}, tokens: [] }
  const add = (bucket, field, value) => ((bucket[field] ||= []).includes(value) ? null : bucket[field].push(value))

  for (const m of String(input).matchAll(TOKEN)) {
    const [raw, neg, prefix, quoted, bare] = m
    const negate = neg === '-'
    const key = prefix?.toLowerCase()

    if (key === 'after' || key === 'before') {
      const value = quoted ?? bare
      out.date[key] = value
      out.tokens.push({ raw, kind: 'date', field: key, value })
      continue
    }

    if (bare?.startsWith('#') && !key && bare.length > 1) {
      const value = bare.slice(1)
      add(negate ? out.exclude : out.filters, 'tags', value)
      out.tokens.push({ raw, kind: 'filter', field: 'tags', value, negate, via: 'hash' })
      continue
    }

    const field = key ? index?.fields?.[key] ?? FIELD_ALIASES[key] : null
    if (field) {
      const value = quoted ?? bare
      const compare = comparisonOf(bare, negate)
      if (compare) {
        (out.compare[field] ||= []).push(compare)
        out.tokens.push({ raw, kind: 'filter', field, value, negate, via: 'prefix', compare })
        continue
      }
      add(negate ? out.exclude : out.filters, field, value)
      out.tokens.push({ raw, kind: 'filter', field, value, negate, via: 'prefix' })
      continue
    }

    const value = key ? raw.replace(/^-/, '') : (quoted ?? bare)
    if (!value) continue

    if (!quoted && !negate && index) {
      const hit = index.vocabulary.get(singular(norm(value)))
      if (hit) {
        add(out.filters, hit.field, hit.value)
        out.tokens.push({ raw, kind: 'filter', field: hit.field, value: hit.value, negate: false, via: 'smart' })
        continue
      }
    }

    out.terms.push({ value, negate, phrase: Boolean(quoted) })
    out.tokens.push({ raw, kind: 'term', value, negate, phrase: Boolean(quoted) })
  }
  return out
}
