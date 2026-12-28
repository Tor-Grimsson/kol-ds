/**
 * Runnable self-check.  `pnpm --filter @kolkrabbi/kol-search test`
 */
import assert from 'node:assert'
import { createIndex, search, parseQuery, compares, highlightRanges, singular, matchSearchItems, tagGraph, indexGraph, createSearch, readAddress, writeAddress, dateFilter } from './index.js'

const items = [
  { id: 'button', title: 'Button', kind: 'component', space: 'components', category: 'Atoms', tags: ['pattern/action'], description: 'The one button.' },
  { id: 'color-anatomy', title: 'ColorAnatomy', kind: 'component', space: 'components', category: 'Styleguide', description: 'How a colour is built.' },
  { id: 'app-hub', title: 'AppHub', kind: 'component', space: 'components', category: 'Organisms', description: 'Shell + Hub; the atom of an app.' },
  { id: 'input', title: 'Input', kind: 'component', space: 'components', category: 'Atoms', tags: ['pattern/input'] },
  { id: 'sizes', title: 'Sizes', kind: 'doc', space: 'docs', category: 'Foundations', tags: ['domain/layout'], headings: ['One height per size'], date: '2026-09-01', body: 'every button family hits it' },
  { id: 'release', title: 'Release pipeline', kind: 'doc', space: 'docs', category: 'Operations', tags: ['domain/release'], date: '2026-08-14' },
]
const index = createIndex(items)

assert.equal(singular('atoms'), 'atom')
assert.equal(singular('categories'), 'category')
assert.equal(singular('class'), 'class')
assert.deepEqual(highlightRanges('ColorAnatomy', ['atom']), [[7, 11]])
assert.deepEqual(highlightRanges('…at kol writing/stack/article', ['stack']), [[16, 21]])
assert.deepEqual(highlightRanges('Café / café', ['cafe']), [[0, 4], [7, 11]])

const p = parseQuery('tag:domain/layout in:docs -legacy "atom" after:2026-09-01 #x http://a', index)
assert.deepEqual(p.filters, { tags: ['domain/layout', 'x'], space: ['docs'] })
assert.deepEqual(p.terms.map((t) => [t.value, t.negate, t.phrase]), [['legacy', true, false], ['atom', false, true], ['http://a', false, false]])
assert.deepEqual(p.date, { after: '2026-09-01' })
const smart = parseQuery('atom button', index)
assert.deepEqual(smart.filters, { category: ['Atoms'] }, 'atom names the Atoms category')
assert.deepEqual(smart.terms.map((t) => t.value), ['button'])
assert.equal(smart.tokens[0].via, 'smart')

const rated = { fields: { opponent_rating: 'opponent_rating', elo2: 'elo2', played: 'played' }, vocabulary: new Map() }
const said = (q) => parseQuery(q, rated)
assert.deepEqual(said('opponent_rating:1800 elo2:9').filters, { opponent_rating: ['1800'], elo2: ['9'] }, 'an underscore and a digit in a prefix')
assert.deepEqual(said('opponent_rating:1800').compare, {})
for (const op of ['>', '>=', '<', '<=']) {
  const c = said(`opponent_rating:${op}1800`)
  assert.deepEqual(c.compare, { opponent_rating: [{ op, value: '1800', negate: false }] })
  assert.deepEqual([c.filters, c.terms], [{}, []])
  assert.deepEqual(c.tokens, [{ raw: `opponent_rating:${op}1800`, kind: 'filter', field: 'opponent_rating', value: `${op}1800`, negate: false, via: 'prefix', compare: c.compare.opponent_rating[0] }])
}
assert.deepEqual(said('opponent_rating:1800..2000').compare, { opponent_rating: [{ op: '..', value: '1800', to: '2000', negate: false }] })
assert.deepEqual(said('-elo2:>5 elo2:<=9').compare, { elo2: [{ op: '>', value: '5', negate: true }, { op: '<=', value: '9', negate: false }] })
assert.deepEqual(said('elo2:">5" played:a..b').filters, { elo2: ['>5'], played: ['a..b'] }, 'quoted, or not a number or a date, it is a value')
assert.deepEqual(said('nothing_here:>5').terms.map((t) => t.value), ['nothing_here:>5'], 'an unknown prefix is a word')
const holds = (q, values) => values.filter((v) => Object.values(said(q).compare).flat().every((c) => compares(v, c)))
assert.deepEqual(holds('elo2:>1800', [900, 1800, 1801n, '2000', null, '', 'x']), [1801n, '2000'])
assert.deepEqual(holds('elo2:>=1800', [900, 1800, 1801]), [1800, 1801])
assert.deepEqual(holds('elo2:<1800', [900, 1800, 1801, null]), [900])
assert.deepEqual(holds('elo2:<=1800', [900, 1800, 1801]), [900, 1800])
assert.deepEqual(holds('elo2:1800..2000', [1799, 1800, 1900, 2000, 2001]), [1800, 1900, 2000])
assert.deepEqual(holds('played:<=2026-09-01', ['2026-08-31', '2026-09-01 14:00', '2026-09-02']), ['2026-08-31', '2026-09-01 14:00'], 'the whole day is in')
assert.deepEqual(holds('played:2025..2026', ['2024-12-31', '2025-01-01', '2026-12-31', '2027-01-01']), ['2025-01-01', '2026-12-31'])
const players = createIndex([{ id: 'a', title: 'A', elo_2: 1500 }, { id: 'b', title: 'B', elo_2: 1900 }, { id: 'c', title: 'C' }], { fields: { elo_2: 'elo_2' } })
assert.deepEqual(search(players, 'elo_2:>1800').results.map((r) => r.item.id), ['b'])
assert.deepEqual(search(players, '-elo_2:>1800').results.map((r) => r.item.id), ['a', 'c'])
const rating = createSearch({ types: [{ id: 'p', label: 'P', items: [{ id: 'a', title: 'A', elo_2: 1500 }, { id: 'b', title: 'B', elo_2: 1900 }] }], filters: [{ id: 'elo_2', label: 'Elo', field: 'elo_2' }] })
assert.deepEqual(rating.run(readAddress('q=elo_2:1500')).state.filters, { elo_2: ['1500'] }, 'typed with an underscore, it is the filter a press makes')
assert.deepEqual(rating.top(readAddress(`q=${encodeURIComponent('elo_2:>1800')}`)).map((r) => r.item.id), ['b'])

const r1 = search(index, 'button')
assert.deepEqual(r1.results.map((r) => r.item.id), ['button', 'sizes'])
assert.equal(r1.results[0].reasons[0].step, 'titleExact')
assert.equal(r1.results[1].reasons[0].field, 'body')

assert.deepEqual(search(index, 'atom').results.map((r) => r.item.id), ['button', 'input'])
assert.deepEqual(search(index, '"atom"').results.map((r) => r.item.id), ['color-anatomy', 'app-hub'], 'a title hit beats a description hit')

const f = search(index, '', { filters: { space: ['docs'] } })
assert.equal(f.total, 2)
assert.deepEqual(f.facets.space, [{ value: 'components', count: 4, selected: false }, { value: 'docs', count: 2, selected: true }])
assert.deepEqual(f.facets.kind, [{ value: 'doc', count: 2, selected: false }])

assert.deepEqual(search(index, '', { scope: { space: 'docs' } }).results.map((r) => r.item.id), ['release', 'sizes'])
assert.deepEqual(search(index, 'in:docs -tag:domain/release').results.map((r) => r.item.id), ['sizes'])
assert.deepEqual(search(index, 'in:docs before:2026-08-31').results.map((r) => r.item.id), ['release'])
assert.deepEqual(search(index, 'button -family').results.map((r) => r.item.id), ['button'])

assert.deepEqual(matchSearchItems([{ label: 'Button', keywords: ['press'] }], 'pre').map((i) => i.matchedKeyword), ['press'])

const g = tagGraph([{ id: 'a', tags: ['X', 'y'] }, { id: 'b', tags: ['x', 'z'] }, { id: 'c', tags: ['x', 'y'] }])
assert.deepEqual(g.nodes.map((n) => [n.id, n.count]), [['x', 3], ['y', 2], ['z', 1]])
assert.deepEqual(g.edges.map((e) => [e.source, e.target, e.weight]).sort(), [['x', 'y', 2], ['x', 'z', 1]])

const gi = [{ id: 'a', title: 'Alpha', tags: ['x', 'y'] }, { id: 'b', title: 'Beta', tags: ['x'] }, { id: 'c', title: 'Gamma' }]
assert.deepEqual(indexGraph(gi), tagGraph(gi), 'nothing switched on is the tag graph')
const gf = indexGraph(gi, { files: true })
assert.deepEqual(gf.nodes.map((n) => n.id).sort(), ['file:a', 'file:b', 'x', 'y'])
assert.deepEqual(gf.edges.map((e) => [e.source, e.target]).sort(), [['file:a', 'x'], ['file:a', 'y'], ['file:b', 'x']], 'tags join through their files')
assert.deepEqual(indexGraph(gi, { orphans: true }).nodes.filter((n) => n.orphan).map((n) => n.label), ['Gamma'])
assert.deepEqual(indexGraph(gi, { files: true, filter: 'alp' }).nodes.map((n) => n.id), ['file:a'])

assert.deepEqual(highlightRanges('Þórður', ['thordur']), [[0, 6]])
assert.equal(search(createIndex([{ id: 'a', title: 'Þorbjörg' }]), 'thorbjorg').total, 1)
assert.equal(search(createIndex([{ id: 'a', title: 'Þorbjörg' }]), 'þorb').total, 1)

const books = [{ id: 'k', title: 'Knowledge', shelf: 'notes', tags: ['a', 'b'], date: '2026-12-14' }, { id: 'm', title: 'Manual', shelf: 'work', date: '2020-01-01' }]
const chapters = [{ id: 'k/1', title: 'Bingo night', shelf: 'notes', by: 'Ada' }, { id: 'm/1', title: 'Bingo', shelf: 'work' }]
const model = createSearch({
  types: [{ id: 'books', label: 'Books', items: books }, { id: 'chapters', label: 'Chapters', items: chapters }],
  filters: [{ id: 'in', label: 'In', field: 'shelf', labelOf: (v) => `${v[0].toUpperCase()}${v.slice(1)}` }, { id: 'tag', label: 'Tag', field: 'tags' }, { id: 'by', label: 'By', field: 'by' }, { id: 'none', label: 'None', field: 'nothing' }, dateFilter({ now: () => Date.parse('2026-12-15') })],
  sorts: [{ id: 'title', label: 'Title', by: (a, b) => a.title.localeCompare(b.title) }],
  scopes: [{ id: 'work', label: 'Work', test: (i) => i.shelf === 'work' }, { id: 'out', label: 'Out', types: [{ id: 'plugins', label: 'Plugins', items: [{ id: 'p', title: 'Bingo plugin' }] }] }],
})
const pick = [null, 'x y', 'é&=#'], flt = [{}, { in: ['notes'] }, { in: ['notes', 'work'], tag: ['a'], date: ['week'] }]
for (const q of pick) for (const type of [null, 'chapters']) for (const filters of flt) for (const sort of [null, 'title']) for (const dir of [null, 'desc']) for (const scope of [null, 'work']) for (const view of [null, 'list']) {
  const address = writeAddress({ q: q ?? '', type, filters, sort, dir, scope, view })
  assert.equal(writeAddress(readAddress(address)), address)
  assert.deepEqual(readAddress(address), { q: q ?? '', type, filters, sort, dir, scope, view })
}
const ids = (address) => { const o = model.run(readAddress(address)); return [o.tab.id, o.results.map((r) => r.item.id), o.tabs.map((t) => t.count)] }
assert.deepEqual(ids('q=bingo'), ['chapters', ['m/1', 'k/1'], [0, 2]], 'the first tab with a match opens')
assert.deepEqual(ids('q=bingo&in=notes'), ids('q=bingo in:notes'.replace(/ /g, '%20')), 'picked or typed, one filter')
assert.deepEqual(ids('q=bingo%20in:Notes%20type:chapters'), ids('q=bingo&type=chapters&in=notes'))
assert.deepEqual(ids('q=bingo&sort=title&dir=desc')[1], ['k/1', 'm/1'])
assert.deepEqual(ids('q=bingo&scope=work')[1], ['m/1'])
assert.deepEqual(ids('q=bingo&scope=out'), ['plugins', ['p'], [1]])
assert.deepEqual(ids('date=week')[1], ['k'])
assert.deepEqual(model.available(readAddress('')).map((f) => f.id), ['in', 'tag', 'by', 'date'], 'a filter no item has is left out')
assert.deepEqual(model.values('in', readAddress('q=bingo&in=notes')).map((v) => [v.label, v.count, v.selected]), [['Notes', 1, true], ['Work', 1, false]])
assert.deepEqual(model.top(readAddress('q=bingo')).map((r) => r.item.id), ['m/1', 'k/1'])
assert.deepEqual(model.run(readAddress('q=x'), { books: { items: books, total: 100, more: true } }).tabs.map((t) => [t.count, t.more]), [[100, true], [0, false]])

const many = createSearch({ types: [{ id: 'all', label: 'All', items: Array.from({ length: 10000 }, (_, i) => ({ id: String(i), title: `File number ${i}`, tags: [`t${i % 500}`], body: 'words in the body of it' })) }], filters: [{ id: 'tag', label: 'Tag', field: 'tags' }] })
many.top(readAddress('q=f'))
const t0 = performance.now()
many.top(readAddress('q=file'))
console.log(`10 000 items, one key: ${(performance.now() - t0).toFixed(1)} ms`)
console.log('kol-search self-check: OK')
