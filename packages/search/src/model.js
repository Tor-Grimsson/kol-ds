/**
 * The search model: what an app can search, described once, and everything its surfaces ask of it. No React and no DOM;
 * kol-component's `useSearch` wires it to a field, an address and the kept searches.
 *
 *   const model = createSearch({
 *     types:   [{ id: 'books', label: 'Books', icon: 'book-open', items }],           // a tab each, in this order
 *     filters: [{ id: 'in', label: 'In', all: 'All shelves', hint: 'Filter by shelf', field: 'shelf' }],
 *     sorts:   [{ id: 'title', label: 'Title', by: (a, b) => a.title.localeCompare(b.title) }],
 *     scopes:  [{ id: 'knowledge', label: 'Knowledge', test: (item) => item.shelf === 'knowledge' }],
 *   })
 *
 * An item is kol-search's (`id`, `title`, the rest optional). A filter reads an item's `field`; its `values`
 * (`[{ value, label }]`) are the items' own when unset; `test(item, value)` in place of `field` decides for itself (a date).
 * With no word typed the items keep their own order; `given` names it ('Most recent').
 * A scope is one place searched alone: a `test` over the same items, or its own `types`.
 *
 * THE STATE is one plain object, `{ q, type, filters, sort, dir, scope, view }`, whatever surface changed it: `readAddress`
 * and `writeAddress` turn it into an address and back, and a filter typed in the field (`in:knowledge`) becomes the same
 * filter a press makes (`model.lift`).
 */
import { createIndex, search } from './search.js'
import { parseQuery } from './query.js'
import { norm, highlightRanges } from './text.js'

const RESERVED = ['q', 'type', 'sort', 'dir', 'scope', 'view']
const EMPTY = { q: '', type: null, filters: {}, sort: null, dir: null, scope: null, view: null }
const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : [v])
const names = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

export function readAddress(address = '', filterIds = null) {
  const p = new URLSearchParams(address)
  const state = { ...EMPTY, filters: {} }
  for (const k of RESERVED) if (p.get(k)) state[k] = p.get(k)
  for (const k of new Set(p.keys())) {
    if (RESERVED.includes(k) || (filterIds && !filterIds.includes(k))) continue
    const values = [...new Set(p.getAll(k).filter(Boolean))]
    if (values.length) state.filters[k] = values
  }
  return state
}

export function writeAddress(state) {
  const p = new URLSearchParams()
  for (const k of RESERVED) if (state[k]) p.set(k, state[k])
  for (const [k, values] of Object.entries(state.filters ?? {})) for (const v of values ?? []) p.append(k, v)
  return p.toString()
}

const DAY = 864e5
const iso = (ms) => new Date(ms).toISOString().slice(0, 10)

/** A filter by how long ago an item's `field` (an ISO date) was. */
export const dateFilter = ({ id = 'date', label = 'Date', all = 'Any time', hint = 'Filter by date', field = 'date', now = () => Date.now() } = {}) => {
  const since = { week: 7, month: 30, year: 365 }
  return {
    id, label, all, hint, single: true,
    values: [{ value: 'week', label: 'Past week' }, { value: 'month', label: 'Past month' }, { value: 'year', label: 'Past year' }],
    test: (item, value) => !!item[field] && String(item[field]).slice(0, 10) >= iso(now() - (since[value] ?? 0) * DAY),
  }
}

export function createSearch({ types = [], filters = [], sorts = [], scopes = [], smart = [], given = 'Relevance' } = {}) {
  for (const f of filters) if (RESERVED.includes(f.id)) throw new Error(`kol-search: a filter cannot be called "${f.id}"`)
  const byField = filters.filter((f) => f.field)
  const byTest = filters.filter((f) => f.test)
  const facets = [...new Set([...byField.map((f) => f.field), ...smart])]
  const fields = Object.fromEntries(byField.map((f) => [f.id, f.field]))
  const ids = filters.map((f) => f.id)
  const indexes = new WeakMap()
  const indexOf = (type) => {
    const items = type.items ?? []
    const held = indexes.get(items)
    if (held) return held
    const index = createIndex(items, { facets, smart, fields })
    indexes.set(items, index)
    return index
  }
  const scopeOf = (state) => scopes.find((s) => s.id === state.scope) ?? null
  const typesOf = (state) => scopeOf(state)?.types ?? types
  const valueOf = (f, text, state) => valuesOf(f, { ...state, q: '', filters: {} }).find((v) => norm(v.value) === norm(text) || norm(v.label) === norm(text))?.value

  const lift = (state) => {
    const next = { ...EMPTY, ...state, filters: { ...state.filters } }
    const words = []
    for (const t of parseQuery(next.q).tokens) {
      const m = /^([a-z][a-z0-9_-]*):(?:"([^"]*)"|(.+))$/i.exec(t.raw.replace(/^#(?=.)/, 'tag:'))
      const key = m?.[1].toLowerCase(), said = m?.[2] ?? m?.[3]
      const type = key === 'type' && typesOf(next).find((x) => norm(x.id) === norm(said) || norm(x.label) === norm(said))
      const f = key && filters.find((x) => x.id === key)
      const value = f && valueOf(f, said, next)
      if (type) next.type = type.id
      else if (value != null) next.filters[f.id] = f.single ? [value] : [...new Set([...(next.filters[f.id] ?? []), value])]
      else words.push(t.raw)
    }
    next.q = words.join(' ')
    return next
  }

  const match = (type, state, skip) => {
    const picked = Object.fromEntries(byField.filter((f) => f.id !== skip && state.filters[f.id]?.length).map((f) => [f.field, state.filters[f.id]]))
    const tests = byTest.filter((f) => f.id !== skip && state.filters[f.id]?.length)
    const scope = scopeOf(state)
    const inside = scope?.test
    const out = search(indexOf(type), state.q, { filters: picked, given: true })
    const keep = (item) => (!inside || inside(item)) && tests.every((f) => state.filters[f.id].some((v) => f.test(item, v)))
    return inside || tests.length ? out.results.filter((r) => keep(r.item)) : out.results
  }

  const valuesOf = (f, state, type) => {
    const counts = new Map()
    const over = type ? [type] : typesOf(state)
    for (const t of over) {
      for (const { item } of match(t, state, f.id)) {
        for (const v of f.test ? f.values.filter((x) => f.test(item, x.value)).map((x) => x.value) : list(item[f.field]).map(String)) counts.set(v, (counts.get(v) ?? 0) + 1)
      }
    }
    const known = f.values?.map((v) => ({ ...v, value: String(v.value) })) ?? [...counts.keys()].map((value) => ({ value, label: f.labelOf?.(value) ?? value })).sort((a, b) => names.compare(a.label, b.label))
    const picked = state.filters[f.id] ?? []
    return known.map((v) => ({ ...v, count: counts.get(v.value) ?? 0, selected: picked.includes(v.value) })).filter((v) => v.count || v.selected)
  }

  const held = new WeakMap()
  const hasValue = (f, items) => {
    const known = held.get(items) ?? held.set(items, {}).get(items)
    return known[f.id] ??= f.loaded || items.some((item) => (f.test ? f.values.some((v) => f.test(item, v.value)) : list(item[f.field]).length > 0))
  }

  const run = (raw, loaded) => {
    const state = lift(raw)
    const all = typesOf(state)
    const tabs = all.map((t) => {
      if (loaded) {
        const got = loaded[t.id] ?? {}
        const items = got.items ?? []
        return { ...t, results: items.map((item) => ({ item, score: 0, reasons: [] })), count: got.total ?? items.length, more: !!got.more }
      }
      const results = match(t, state)
      return { ...t, results, count: results.length, more: false }
    })
    const tab = tabs.find((t) => t.id === state.type) ?? tabs.find((t) => t.count) ?? tabs[0] ?? null
    const sort = sorts.find((s) => s.id === state.sort) ?? null
    const turn = state.dir === 'desc' ? -1 : 1
    const results = !tab ? [] : sort && !loaded ? [...tab.results].sort((a, b) => sort.by(a.item, b.item) * turn) : tab.results
    return { state, tabs, tab, results, sort, scope: scopeOf(state), total: tabs.reduce((n, t) => n + t.count, 0) }
  }

  const words = (state) => parseQuery(state.q).terms.filter((t) => !t.negate).map((t) => t.value)

  return {
    types, filters, sorts, scopes, filterIds: ids, given,
    lift, run,
    scopeOf, typesOf,
    top: (raw, limit = 5) => {
      const state = lift(raw)
      const over = typesOf(state).filter((t) => !state.type || t.id === state.type)
      return over.flatMap((t, at) => match(t, state).slice(0, limit).map((r) => ({ ...r, type: t, at })))
        .sort((a, b) => b.score - a.score || a.at - b.at).slice(0, limit).map(({ at, ...r }) => r)
    },
    values: (id, raw, type) => { const f = filters.find((x) => x.id === id); return f ? valuesOf(f, lift(raw), type) : [] },
    available: (raw, type) => {
      const state = lift(raw), over = type ? [type] : typesOf(state)
      return filters.filter((f) => state.filters[f.id]?.length || over.some((t) => hasValue(f, t.items ?? [])))
    },
    labelOf: (id, value) => { const f = filters.find((x) => x.id === id); return f?.values?.find((v) => String(v.value) === value)?.label ?? f?.labelOf?.(value) ?? value },
    readings: (words, type = types[0]) => parseQuery(lift({ ...EMPTY, q: words }).q, type ? indexOf(type) : null).tokens.filter((t) => t.kind !== 'term' || t.negate),
    marks: (text, raw) => highlightRanges(text, words(lift(raw))),
    has: (state) => !!(state.q || state.type || state.scope || Object.values(state.filters ?? {}).some((v) => v?.length)),
  }
}
