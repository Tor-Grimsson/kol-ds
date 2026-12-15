import { Fragment, useContext, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Input, Tag, useSearch } from '@kolkrabbi/kol-component'
import { CatalogSearch } from '@kolkrabbi/kol-shell'
import ResultRow from './ResultRow.jsx'
import { ShellSearchScopeContext } from '../shell/ShellLayout.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { createSearch, parseQuery } from '@kolkrabbi/kol-search'

/**
 * SearchPage — The search results page of a docs shell. Enter in the shell's search modal lands here with `?q=`; so does a
 * tag clicked anywhere (`#tag`). It is kol-shell's `CatalogSearch` drawn as a list of rows over kol-component's `useSearch`
 * (plan-2026-12-15-one-search 3.4: one results page, not two): a field, the results' count, the filters and the order in view,
 * the rows. The whole state is the address, so Back returns to the same results and a search can be shared as a link. A filter
 * typed in the field (`in:`, `kind:`, `cat:`, `tag:`) is the filter a menu sets; `-word`, dates and a bare word that names a
 * category stay in the words, and "Read as" says how they were read.
 *
 * @param {Array}  items   kol-search items: { id, title, href, kind?, space?, category?, tags?, headings?, keywords?, description?, date? }
 * @param {Array}  [spaces] the scope's values, `[{ value, label }]` in header order — `value` is an item's `space`
 * @param {Array}  [facets] `[[field, label]]`, a filter each (default kind, category, tags)
 * @param {string} [resultsPath] the route that shows results, when this box can also sit on another page
 * @param {'underline'|'wash'} [rowVariant='underline']  ResultRow's
 * @param {'facts'|'path'} [rowMeta='facts']  a row's second line: its kind, category, space and date, or its address
 * @param {Object} [kindIcons]  `{ [kind]: icon }`
 */
const DEFAULT_FACETS = [['kind', 'Kind'], ['category', 'Category'], ['tags', 'Tags']]
const ID = { space: 'in', kind: 'kind', category: 'cat', tags: 'tag' }

function Highlight({ text, ranges }) {
  if (!ranges?.length) return text
  const out = []
  let at = 0
  ranges.forEach(([s, e], i) => {
    if (s > at) out.push(<Fragment key={`t${i}`}>{text.slice(at, s)}</Fragment>)
    out.push(<span key={`m${i}`} className="underline decoration-2 underline-offset-4">{text.slice(s, e)}</span>)
    at = e
  })
  if (at < text.length) out.push(<Fragment key="rest">{text.slice(at)}</Fragment>)
  return out
}

const readToken = (t) => (t.kind === 'term' ? `not “${t.value}”`
  : t.kind === 'date' ? `${t.field} ${t.value}`
    : `${t.negate ? 'not ' : ''}${t.field === 'tags' ? 'tag' : t.field}: ${t.value}${t.via === 'smart' ? ' (from the word)' : ''}`)

export default function SearchPage({ items = [], spaces: allSpaces = [], facets = DEFAULT_FACETS, rowVariant = 'underline', rowMeta = 'facts', kindIcons, resultsPath }) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const inScope = useContext(ShellSearchScopeContext)
  const scopeKey = inScope?.join('\n')
  const facetKey = facets.flat().join('\n')
  const spaceKey = allSpaces.map((s) => s.value).join('\n')
  const model = useMemo(() => createSearch({
    types: [{ id: 'all', label: 'Results', items: inScope ? items.filter((i) => inScope.includes(i.space)) : items }],
    filters: [
      ...(allSpaces.length ? [{ id: ID.space, label: 'Scope', all: 'Everything', field: 'space', values: inScope ? allSpaces.filter((s) => inScope.includes(s.value)) : allSpaces }] : []),
      ...facets.map(([field, label]) => ({ id: ID[field] ?? field, label, all: `${label}: all`, field })),
    ],
    sorts: [
      { id: 'title', label: 'Title', by: (a, b) => String(a.title).localeCompare(String(b.title)) },
      ...(items.some((i) => i.date) ? [{ id: 'date', label: 'Date', orders: [['desc', 'Newest first'], ['asc', 'Oldest first']], by: (a, b) => String(a.date ?? '').localeCompare(String(b.date ?? '')) }] : []),
    ],
    smart: ['category', 'kind', 'space'],
  }), [items, scopeKey, facetKey, spaceKey]) // eslint-disable-line react-hooks/exhaustive-deps
  const write = (text, { replace } = {}) => navigate({ pathname: resultsPath, search: text ? `?${text}` : '' }, { replace })
  const s = useSearch(model, { address: { read: () => params.toString(), write } })
  const type = (words) => {
    s.setText(words)
    const p = new URLSearchParams(params)
    if (words.trim()) p.set('q', words); else p.delete('q')
    write(p.toString(), { replace: true })
  }
  const q = params.get('q') ?? ''
  const read = s.open ? model.readings(q) : []
  const drop = (raw) => type(parseQuery(q).tokens.filter((t) => t.raw !== raw).map((t) => t.raw).join(' '))
  const results = s.open ? s.results : null
  const total = results?.tabs[0]?.count ?? 0

  return (
    <div className="flex flex-col gap-6">
      {q && <h1 className="kol-doc-section-title">{`${total} result${total === 1 ? '' : 's'} for “${q}”.`}</h1>}
      <div className="flex flex-col gap-3">
        <Input value={s.text} onChange={(e) => type(e.target.value)} onClear={() => type('')} placeholder="Search — try atom, tag:pattern/input, in:docs, -legacy" iconLeft="search" size="md" aria-label="Search query" autoFocus />
        {read.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="kol-doc-eyebrow">Read as</span>
            {read.map((t, i) => <Tag key={`${t.raw}-${i}`} hash={false} variant="secondary" onRemove={() => drop(t.raw)} removeLabel={`Remove ${t.raw}`}>{readToken(t)}</Tag>)}
          </div>
        )}
      </div>
      {results && (
        <div id="results" className="scroll-mt-20">
          <CatalogSearch {...results} flow
            listing={(rows, hits) => (
              <ol className="flex flex-col border-t border-fg-08">
                {rows.map((item, i) => (
                  <li key={item.id} className="border-t border-fg-08 first:border-t-0">
                    <ResultRow to={item.href} variant={rowVariant} title={<Highlight text={item.title} ranges={hits[i].highlights?.title} />}
                      icon={kindIcons?.[item.kind] && <IconLoader name={kindIcons[item.kind]} size={14} />}
                      meta={rowMeta === 'path' ? item.href : [item.kind, item.category, item.space, item.date].filter(Boolean).join(', ')} description={item.description} />
                  </li>
                ))}
              </ol>
            )} />
        </div>
      )}
    </div>
  )
}
