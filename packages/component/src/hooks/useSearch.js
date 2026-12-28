import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { readAddress, writeAddress } from '@kolkrabbi/kol-search'

/**
 * useSearch: kol-search's model wired to a field, an address and the kept searches: the one wiring under every search
 * surface (plan-2026-12-15-one-search 2.1). An app makes its model once (`createSearch`, kol-search) and spreads what this
 * returns:
 *
 *   const s = useSearch(model, { address, keep, recent, row })
 *   <HomeRail {...s.field} />                 the field and its panel (SearchPopover)
 *   <Input {...s.bar} />                      a plain field, for one place (`scope`) in a top bar
 *   <CatalogSearch {...s.results} />          the results view (kol-shell), while `s.open`
 *   s.top(words), s.allRow(words)            the command overlay's rows: the same matches, and the last row to the results
 *
 * @param {Object}   model       `createSearch(...)`
 * @param {Object}   [address]   `{ read: () => 'q=…', write: (text, { replace }) }`, the app's own router; unset, held here
 * @param {Object}   [keep]      `{ read: () => [words], write: (words) }`, where the last five searches live; unset, held here
 * @param {Array}    [recent]    items for the panel while the field is empty
 * @param {Function} [row]       `(item, type) => ({ name, tile | leading, folder, edited, onOpen })`, a panel's row
 * @param {string}   [scope]     the id of the model's scope this field searches alone (a second field); unset: everything
 * @param {Function} [load]      `(state, { signal }) => Promise<{ [typeId]: { items, total, more } }>` when the items live on
 *                               a server: the old results stay until the new ones come, a late answer is dropped
 * @param {number}   [delay=200] how long the field rests before the panel asks `load`
 * @param {number}   [limit=5]   the panel's matches
 * @param {boolean}  [live=false] the results stand under the field: they follow it as it is typed, a filter picked in the panel
 *                               works at once, and the address is written when the typing rests
 */
const BLANK = { q: '', type: null, filters: {}, sort: null, dir: null, scope: null, view: null }

function useLoaded(load, state, delay) {
  const key = load && state ? writeAddress(state) : null
  const [held, setHeld] = useState({ key: null, data: null, error: null })
  const [again, setAgain] = useState(0)
  const ask = useRef(null)
  ask.current = { load, state }
  useEffect(() => {
    if (key == null) return undefined
    const stop = new AbortController()
    const t = setTimeout(() => {
      Promise.resolve().then(() => ask.current.load(ask.current.state, { signal: stop.signal })).then(
        (data) => { if (!stop.signal.aborted) setHeld({ key, data, error: null }) },
        (error) => { if (!stop.signal.aborted) setHeld((h) => ({ key, data: h.data, error })) },
      )
    }, delay)
    return () => { clearTimeout(t); stop.abort() }
  }, [key, again, delay])
  if (key == null) return { status: 'ready', data: null }
  return { data: held.data, status: held.key !== key ? 'loading' : held.error ? 'failed' : 'ready', retry: () => { setHeld((h) => ({ ...h, key: null })); setAgain((n) => n + 1) } }
}

export default function useSearch(model, { address, keep, recent = [], row = (item) => ({ name: item.title }), scope = null, load, delay = 200, limit = 5, live: follows = false } = {}) {
  const [ownAddress, setOwnAddress] = useState('')
  const [ownKept, setOwnKept] = useState([])
  const at = address ? address.read() : ownAddress
  const write = (state, replace = false) => { const text = writeAddress(state); if (address) address.write(text, { replace }); else setOwnAddress(text) }
  const kept = (keep ? keep.read() : ownKept) ?? []
  const setKept = (next) => (keep ? keep.write(next) : setOwnKept(next))

  const said = useMemo(() => readAddress(at, model.filterIds), [at, model])
  const mine = (said.scope ?? null) === scope
  const state = mine ? said : { ...BLANK, scope }
  const open = model.has(said)
  const [text, setText] = useState(state.q)
  const [draft, setDraft] = useState(null)
  const typed = useRef(null)
  useEffect(() => {
    const own = typed.current === at
    typed.current = null
    if (!own) { setText(state.q); setDraft(null) }
  }, [at, scope]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!follows || text === state.q) return undefined
    const t = setTimeout(() => {
      const next = { ...state, q: text }
      typed.current = writeAddress(next)
      write(next, true)
    }, delay)
    return () => clearTimeout(t)
  }, [follows, text, at, scope]) // eslint-disable-line react-hooks/exhaustive-deps

  const keepWords = (words) => { const w = words.trim(); if (w) setKept([w, ...kept.filter((k) => k !== w)].slice(0, 5)) }
  const submit = (words = text) => {
    const next = model.lift({ ...state, type: null, ...draft, q: words.trim() })
    if (!next.q && !next.type && !Object.values(next.filters).some((v) => v?.length)) return
    keepWords(words)
    setDraft(null)
    setText(next.q)
    write(next)
  }
  const clear = () => {
    setText(''); setDraft(null)
    if (open && mine) write(Object.values(state.filters).some((v) => v.length) ? { ...state, q: '', type: null } : BLANK)
  }
  const live = mine && (open || follows)
  const change = (patch) => (live ? write({ ...state, ...(follows ? { q: text } : null), ...patch }, true) : setDraft((d) => ({ ...d, ...patch })))
  const drafted = { ...state, ...draft }

  const toggle = (from, f, value) => {
    const had = from.filters[f.id] ?? []
    const next = value == null ? [] : had.includes(value) ? had.filter((v) => v !== value) : f.single ? [value] : [...had, value]
    return { filters: { ...from.filters, [f.id]: next } }
  }
  const filterMenu = (from, f, type, pick = change) => {
    const values = f.loaded ? f.values.map((v) => ({ ...v, selected: from.filters[f.id]?.includes(v.value) })) : model.values(f.id, from, type)
    return {
      search: values.length > 12 ? { placeholder: f.label, empty: 'No matches' } : undefined,
      closeOnSelect: !!f.single,
      groups: [
        [{ label: f.all ?? `All`, check: !from.filters[f.id]?.length, run: () => pick(toggle(from, f, null)) }],
        values.map((v) => ({ label: v.label, shortcut: v.count == null ? undefined : String(v.count), check: !!v.selected, run: () => pick(toggle(from, f, v.value)) })),
      ],
    }
  }
  const pickedOf = (from, f) => (from.filters[f.id] ?? []).map((v) => model.labelOf(f.id, v))
  const inWords = (names) => (names.length > 2 ? `${names.slice(0, 2).join(', ')} and ${names.length - 2} more` : names.join(', '))

  useEffect(() => {
    if (load) return undefined
    const t = setTimeout(() => model.top({ ...BLANK, q: 'a' }, 1), 600)
    return () => clearTimeout(t)
  }, [model, !load]) // eslint-disable-line react-hooks/exhaustive-deps

  const resting = useDeferredValue(text)
  const asked = useMemo(() => ({ ...state, ...draft, q: resting }), [resting, draft, at, model, scope]) // eslint-disable-line react-hooks/exhaustive-deps
  const typing = !!resting.trim()
  const panelLoad = useLoaded(load, typing ? model.lift(asked) : null, delay)
  const best = useMemo(() => {
    if (!typing) return recent.slice(0, limit).map((item) => ({ item, type: null }))
    if (load) return model.run(asked, panelLoad.data ?? {}).tabs.flatMap((t) => t.results.map((r) => ({ ...r, type: t }))).slice(0, limit)
    return model.top(asked, limit)
  }, [typing, asked, model, recent, limit, panelLoad.data]) // eslint-disable-line react-hooks/exhaustive-deps

  const types = model.typesOf(state)
  const panel = {
    filters: [
      ...(types.length > 1 ? [{ id: 'type', label: 'Type:', hint: 'Filter by type', value: types.find((t) => t.id === drafted.type)?.label,
        menu: () => ({ groups: [[{ label: 'All types', check: !drafted.type, run: () => change({ type: null }) }, ...types.map((t) => ({ label: t.label, icon: t.icon, check: drafted.type === t.id, run: () => change({ type: t.id }) }))]] }) }] : []),
      ...model.available(drafted).map((f) => ({ id: f.id, label: `${f.label}:`, hint: f.hint, value: inWords(pickedOf(drafted, f)), menu: () => filterMenu(drafted, f) })),
    ],
    searches: typing ? kept.filter((k) => k !== resting && k.toLowerCase().startsWith(resting.trim().toLowerCase())) : kept,
    onForget: (words) => setKept(kept.filter((k) => k !== words)),
    onSearch: keepWords,
    onSubmit: submit,
    files: best.map(({ item, type }) => ({ id: `${type?.id ?? ''}/${item.id}`, ...row(item, type) })),
    recentLabel: typing ? 'Best matches' : 'Recent',
    empty: typing && !best.length ? (panelLoad.status === 'loading' ? 'Searching…' : panelLoad.status === 'failed' ? 'The search did not answer.' : `Nothing matches “${resting.trim()}”.`) : undefined,
    allLabel: typing ? `All results for “${text.trim()}”` : undefined,
  }

  const viewLoad = useLoaded(load, live ? model.lift(state) : null, 0)
  const cache = useRef(null)
  const results = () => {
    const data = load ? viewLoad.data ?? {} : undefined
    const q = follows ? resting : state.q
    if (cache.current?.at !== at || cache.current.q !== q || cache.current.model !== model || cache.current.data !== data || cache.current.scope !== scope) cache.current = { at, q, model, data, scope, out: model.run({ ...state, q }, data) }
    const { out } = cache.current
    const from = out.state
    const picked = model.filters.filter((f) => from.filters[f.id]?.length)
    return {
      query: from.q,
      scopeLabel: out.scope?.label,
      onWiden: out.scope ? () => write({ ...from, scope: null, type: null, filters: {} }) : undefined,
      tabs: out.tabs.map(({ id, label, icon, count, more }) => ({ id, label, icon, count, more })),
      tab: out.tab?.id,
      onTab: (type) => write({ ...from, type }, true),
      filters: model.available(from, out.tab).map((f) => {
        const names = pickedOf(from, f)
        return { id: f.id, label: f.label, value: names.length ? inWords(names) : f.all ?? 'All', on: names.length > 0, menu: () => filterMenu(from, f, out.tab, (patch) => write({ ...from, ...patch }, true)) }
      }),
      onClearFilters: picked.length ? () => write({ ...from, filters: {} }, true) : undefined,
      sorts: [{ value: 'relevance', label: from.q ? 'Relevance' : model.given }, ...model.sorts.map((s) => ({ value: s.id, label: s.label, orders: s.orders }))],
      sort: from.sort ?? 'relevance',
      dir: from.dir ?? 'asc',
      onSort: (id, dir) => write({ ...from, sort: id === 'relevance' ? null : id, dir: id !== 'relevance' && (dir ?? (id === from.sort ? (from.dir === 'desc' ? 'asc' : 'desc') : 'asc')) === 'desc' ? 'desc' : null }, true),
      view: from.view,
      onView: (view) => write({ ...from, view }, true),
      items: out.results.map((r) => r.item),
      hits: out.results,
      status: viewLoad.status,
      onRetry: viewLoad.retry,
      marks: (words) => model.marks(words, from),
    }
  }

  return {
    state, open, mine, text, setText, submit, clear,
    field: { query: text, onQueryChange: setText, onQueryClear: clear, recent: panel },
    bar: {
      type: 'search', value: text, onChange: (e) => setText(e.target.value), onClear: clear,
      onKeyDown: (e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); submit() } },
    },
    get results() { return results() },
    top: (words, n) => (words.trim() ? model.top({ ...BLANK, scope, q: words }, n) : []),
    allRow: (words) => (words.trim() ? [{ id: 'kol-search-all', label: `All results for “${words.trim()}”`, icon: 'search', run: () => submit(words) }] : []),
  }
}
