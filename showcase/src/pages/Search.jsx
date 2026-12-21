import { useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { TabsRow } from '@kolkrabbi/kol-component'
import { SearchPage, DocsFrontmatter } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import { useFrontmatter } from '../lib/frontmatter.jsx'
import HomeDoc, { HOMES } from '../lib/HomeDoc.jsx'
import { devSpaceShown } from '../lib/devSpace.js'
import { SHELL_ROUTES, SEARCH_VIEWS, LAST_QUERY_KEY, lastSearchQuery, buildShellSearchItems } from '../nav/shell-nav.js'
import { useGraph } from './References.jsx'

/**
 * Search — the showcase's /search: kol-workshop's SearchPage over the same items the search modal
 * searches, plus the reference graph's nodes (a family too large for the search modal). Replaced
 * SearchResults (2026-09-28), whose groups were whatever `sectionLabel` each source emitted —
 * "reference graph, utilities, documentation, molecules" with no scope and no filters.
 */
export function SearchViews() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const active = SEARCH_VIEWS.find((v) => v.path === pathname)?.value
  useEffect(() => {
    if (pathname !== SEARCH_VIEWS[0].path) return
    try { search ? sessionStorage.setItem(LAST_QUERY_KEY, search) : sessionStorage.removeItem(LAST_QUERY_KEY) } catch {   }
  }, [pathname, search])
  return (
    <TabsRow variant="track" choice fill={false}
      tabs={SEARCH_VIEWS.map(({ value, label }) => ({ value, label }))}
      value={active}
      onChange={(v) => navigate(`${SEARCH_VIEWS.find((x) => x.value === v).path}${v === 'results' ? lastSearchQuery() : ''}`)}
    />
  )
}

const KIND_ICONS = { component: 'component-01', block: 'layout', card: 'rectangle', set: 'layers', package: 'database', space: 'folder', guide: 'book-open', specimen: 'paint-drop', 'icon set': 'grid', 'icon group': 'folder', icon: 'grid', tool: 'nav-settings', record: 'journal', reference: 'code', doc: 'file', index: 'library' }

const RESULTS_PATH = SEARCH_VIEWS.find((v) => v.value === 'results').path

export default function Search() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const hasQuery = Boolean(new URLSearchParams(search).get('q'))
  const onResults = pathname === RESULTS_PATH
  useEffect(() => {
    if (!onResults && hasQuery) navigate(`${RESULTS_PATH}${search}`, { replace: true })
  }, [onResults, hasQuery, search, navigate])
  usePageMeta({ tags: HOMES.find((d) => d.id === (onResults ? 'search-results' : 'search'))?.metadata?.tags ?? [], related: [] })
  const { nodes } = useGraph()
  const items = useMemo(() => [
    ...buildShellSearchItems().filter((i) => devSpaceShown() || i.space !== 'development'),
    ...(devSpaceShown() ? nodes : []).map((n) => ({
      id: `node:${n.kind}:${n.name}`,
      title: n.name,
      kind: 'reference',
      space: 'development',
      category: 'Reference graph',
      keywords: [n.definedIn, n.concern].filter(Boolean),
      href: `/references/${encodeURIComponent(n.name)}`,
    })),
  ], [nodes])
  const showFm = useFrontmatter('home')
  const fm = HOMES.find((d) => d.id === (onResults ? 'search-results' : 'search'))?.metadata
  return (
    <div className="flex flex-col gap-6">
      {showFm && fm && <DocsFrontmatter metadata={fm} docId={onResults ? 'search-results' : 'search'} />}
      {!onResults && <HomeDoc id="search" frontmatter={false} />}
      <SearchViews />
      <SearchPage items={items} rowVariant="wash" rowMeta="path" kindIcons={KIND_ICONS} resultsPath={RESULTS_PATH} spaces={SHELL_ROUTES.map((r) => ({ value: r.id, label: r.label }))} />
    </div>
  )
}
