import { useEffect, useMemo, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ShellLayout, ShellRail, RightRail, useTagMode, usePageMetaValue, TagPath, SHELL_SCROLL_ROOT } from '@kolkrabbi/kol-workshop'
import { buildTagCounts, cleanTitle } from '@kolkrabbi/kol-markdown'
import { IconFrame, SettingsChoice, SettingsSwitch, TabsRow, Tooltip, useScrollSpy } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { useGrouping, GROUP_OPTIONS } from './grouping.jsx'
import { useFrontmatterToggle } from './frontmatter.jsx'
import { useDevSpace } from './devSpace.js'
import { REFERENCE_TREE } from './referenceTree.js'
import { TEMPLATES, templateHref, blockHref } from './templates-registry.js'
import { TEMPLATE_BLOCKS } from '../templates/blocks.jsx'
import { SHELL_ROUTES, DOCS_GUIDES, DOCS_SPECIMENS, DEV_TOOLS, SEARCH_VIEWS, LOOKUP_GROUPS, LOOKUP_ROOT, lastSearchQuery, isShellTabActive, buildShellSearchItems, componentTreeRoutes, admittedVaultTree } from '../nav/shell-nav.js'
import PAGE_SECTIONS from '../nav/page-sections.json'
import { PHASE_LOG_ROUTE, VAULT, vaultDocHref } from '../nav/vault.js'
import { BLOCKS, BLOCK_CATEGORIES, CATEGORY_LABELS as BLOCK_LABELS } from './blocks-registry.js'
import { CARDS } from './cards-registry.js'
import { SETS } from './sets-registry.js'
import { isSurfaceAdmitted, anyComponentsAdmitted } from '../nav/admitted.js'
import { labelFromSlug } from '../nav/labels.js'
import { COMPONENTS_AZ } from '../nav/registry.js'
import { ICON_SETS, iconCategories } from '../nav/icon-sets.js'
import { LOBBY_CHAPTERS, LOBBY_INDEX } from '../pages/Lobby.jsx'
import { PACKAGES, TIER_ORDER, packageHref, tierHref, tierLabel } from '../pages/Packages.jsx'
import { APPS, LAYERS } from '../pages/Apps.jsx'
import { ROUNDS, roundHref } from '../pages/OpenQuestions.jsx'
import useEmbed from './useEmbed.js'
import { KolkrabbiWordmark, RailGlyph } from './marks.jsx'

const FONT_OPTIONS = [{ value: 'tg-rot', label: 'TG Rot' }, { value: 'special-gothic', label: 'Special Gothic' }, { value: 'inter', label: 'Inter' }, { value: 'jetbrains-mono', label: 'JetBrains Mono' }, { value: 'malromur', label: 'Malromur' }]
function useFontMode() {
  const [font, setFont] = useState(() => document.documentElement.dataset.font ?? 'tg-rot')
  useEffect(() => {
    const root = document.documentElement
    const on = font !== 'tg-rot'
    try { if (on) localStorage.setItem('kol-font', font); else localStorage.removeItem('kol-font') } catch {   }
    if (on) root.dataset.font = font
    else delete root.dataset.font
  }, [font])
  return [font, setFont]
}

const COMPONENT_BY_NAME = new Map(COMPONENTS_AZ.map((c) => [c.name, c]))

const categoryHref = (cat) => {
  const doc = VAULT.find((d) => new RegExp(`docs/${cat}/INDEX\\.md$`, 'i').test(d.file))
  return doc ? vaultDocHref(doc.id) : undefined
}

/**
 * ShellChrome — the showcase's chrome, mounted ONCE as a route-level layout.
 *
 * Replaces the old per-page model where 11 pages imported DocLayout (which
 * itself rendered TopBar + sidebar + TOC) and 3 imported TopBar directly:
 * fourteen copies of the same decision, which is how they drifted. Pages are
 * now content only and render into the shell's <Outlet/>.
 *
 * The TOC is DERIVED, never passed. Every docs framework (Docusaurus, Nextra,
 * Starlight) walks the rendered headings instead of asking each page for an
 * array — the hand-written arrays here went stale against their own headings.
 */

function useHeadings() {
  const { pathname } = useLocation()
  const [items, setItems] = useState([])

  useEffect(() => {
    const main = document.getElementById('main')
    if (!main) return undefined

    const read = () => {
      const found = [...main.querySelectorAll('h1, h2, h3')]
        .filter((h) => !h.closest('[data-toc-skip], .kol-doc-figure, .kol-preview-stage'))
        .map((h) => {
          if (h.tagName === 'H1' && !h.id && !document.getElementById('page-top')) h.id = 'page-top'
          const id = h.id || h.closest('section[id]')?.id
          return id ? { id, label: h.textContent.trim(), sub: h.tagName === 'H3' } : null
        })
        .filter((x, i, all) => x && all.findIndex((y) => y?.id === x.id) === i)
      setItems((prev) =>
        prev.length === found.length && prev.every((p, i) => p.id === found[i].id && p.label === found[i].label) ? prev : found
      )
    }

    read()
    const observer = new MutationObserver(read)
    observer.observe(main, { childList: true, subtree: true, characterData: true })
    return () => observer.disconnect()
  }, [pathname])

  return items
}

const SEARCH_ITEMS = buildShellSearchItems()
const searchHref = (q) => `/search/results?q=${encodeURIComponent(q)}`

function SpaceToc({ space }) {
  const headings = useHeadings()
  const navigate = useNavigate()
  const { openTagMode } = useTagMode()
  const meta = usePageMetaValue()
  const activeId = useScrollSpy(headings.map((h) => h.id), { root: SHELL_SCROLL_ROOT })
  const topTags = useMemo(() => {
    const inSpace = SEARCH_ITEMS.filter((i) => !space || i.space === space)
    return buildTagCounts(inSpace.map((i) => ({ metadata: { tags: i.tags ?? [] } }))).slice(0, 10)
  }, [space])
  const label = SHELL_ROUTES.find((r) => r.id === space)?.label

  const actions = [
    { id: 'back', label: 'Back', icon: <IconLoader name="arrow-left" size={18} />, onClick: () => navigate(-1) },
    ...(space ? [{ id: 'search', label: `Search ${label}`, icon: <IconLoader name="search" size={18} />, to: searchHref(`in:${space} `) }] : []),
    { id: 'copy', label: 'Copy path', icon: <IconLoader name="copy" size={18} />, onClick: () => navigator.clipboard.writeText(window.location.href) },
    { id: 'graph', label: 'Tag graph', icon: <IconLoader name="polygon" size={18} />, onClick: () => openTagMode(null, { view: 'graph' }) },
  ]

  return (
    <RightRail
      toc={headings}
      activeId={activeId}
      related={(meta?.related ?? []).map((r) => ({ id: r.to, label: r.label, href: r.to, icon: r.icon }))}
      actions={actions}
      topTags={topTags}
      tags={meta?.tags ?? []}
      renderTag={(tag) => <TagPath tag={tag} />}
      onTagClick={(tag) => navigate(searchHref(`#${tag}`))}
      tagsHref="/search/tags"
      icon={IconLoader}
    />
  )
}

const rowsOf = (list) => list.map((x) => ({ id: x.id, label: x.label, path: x.path, ...(x.icon ? { icon: x.icon } : null) }))

const RAIL_ICONS = {
  'lib-components': 'component-01', 'lib-blocks': 'layout', 'lib-templates': 'panel-left', 'tpl-blocks': 'rows', 'lib-apps': 'desktop', 'lib-sets': 'layers', 'lib-packages': 'database',
  'cmp-atoms': 'atomic-atom', 'cmp-molecules': 'atomic-molecule-01', 'cmp-organisms': 'atomic-organism-01', 'cmp-modules': 'layout', 'cmp-utilities': 'nav-settings',
  'set-cards': 'rectangle',
  'spec-foundations': 'slider-01', 'spec-color': 'paint-drop', 'spec-typography': 'type', 'spec-mono': 'type', 'spec-tones': 'opacity', 'spec-styles': 'palette', 'spec-effects': 'shadow-drop',
  'icons-kol-icon-set-interface': 'cursor-click', 'icons-kol-icon-set-editor': 'pen-nib', 'icons-kol-icon-set-signal': 'wave-pulse', 'icons-kol-icon-set-external': 'external-link',
  'icons-kol-icon-set-signal-c-waves': 'wave-sine', 'icons-kol-icon-set-signal-c-patterns': 'dither-halftone', 'icons-kol-icon-set-signal-c-color-gradient': 'gradient-linear',
  'icons-kol-icon-set-signal-c-control': 'shaper-s-curve', 'icons-kol-icon-set-signal-c-geometry': 'shape-cube',
  'docs-shell': 'layout', 'docs-menus': 'hamburger', 'docs-loaders': 'refresh', 'docs-type-roles': 'heading',
  'search-results': 'search', 'search-tags': 'hash-01', 'search-graph': 'polygon', 'search-index': 'view-list',
  'dev-references': 'code', 'dev-quarantine': 'lock', 'dev-open-questions': 'message', 'dev-phase-log': 'journal',
  'ref-components': 'component-01', 'ref-tokens': 'slider-01', 'ref-classes': 'code-simple',
  'lookup-start': 'flag', 'lookup-foundations': 'foundation', 'lookup-taxonomy': 'atomic-atomic-01',
  'cmp-action': 'pointer', 'cmp-display': 'eye-on', 'cmp-feedback': 'bell', 'cmp-input': 'edit', 'cmp-media': 'image',
  'cmp-navigation': 'direction-cross', 'cmp-overlay': 'toggle-overlay', 'cmp-structure': 'columns', 'cmp-wayfinding': 'roadmap', 'cmp-utility': 'nav-settings',
  'blk-hero': 'image', 'blk-marketing': 'trending-up', 'blk-content': 'journal', 'blk-media': 'video', 'blk-color': 'paint-drop',
  'blk-navigation': 'panel-left', 'blk-panel': 'panel-right', 'blk-form': 'clipboard', 'blk-toolbar': 'slider-02', 'blk-other': 'more',
  'layer-engine': 'bolt', 'layer-shell': 'panel-left', 'layer-hub': 'home-01', 'layer-catalog': 'grid', 'layer-tool': 'pen', 'layer-fixture': 'database',
  'pkg-tier-UI': 'metrics', 'pkg-tier-app': 'desktop', 'pkg-tier-engine': 'bolt', 'pkg-tier-client': 'cloud', 'pkg-tier-brand kit': 'kolkrabbi', 'pkg-tier-deprecated alias': 'trash',
  'set-app-shell': 'panel-left', 'set-chess-apparatus': 'chess-rook', 'set-content-filters': 'filter', 'set-content-set-reference': 'rows',
  'set-design-editor': 'pen-nib', 'set-kind-preview': 'eye-on', 'set-media-library': 'image',
  'set-metrics-dashboard': 'stat-chart-a', 'set-mixer': 'slider-02', 'set-prints-store': 'bucket', 'set-rack': 'rack-v',
  'set-loaders': 'refresh', 'set-record-manager-cms': 'database', 'set-section-set': 'row', 'set-stack-blog': 'journal', 'set-styleguide': 'paint-drop', 'set-work-portfolio': 'grid',
}
const RAIL_ICON_RULES = [
  [/^vault-.*overview/, 'info'], [/^vault-.*foundations/, 'foundation'], [/^vault-.*icons/, 'star'], [/^vault-.*components/, 'component-01'],
  [/^vault-.*compositions/, 'layout'], [/^vault-.*brand/, 'kolkrabbi'], [/^vault-.*research/, 'search'], [/^vault-.*breakpoints/, 'mobile'],
  [/^vault-.*release/, 'upload'], [/^vault-.*workbench/, 'terminal'], [/^vault-.*showcase/, 'desktop'], [/^vault-.*content-pipeline/, 'cable-on'],
  [/^vault-.*reference-graph/, 'polygon'], [/^vault-.*workflows/, 'roadmap'], [/^vault-.*apps-tier/, 'layers'], [/^vault-.*cloud-sessions/, 'cloud'],
  [/^vault-.*phase-log/, 'journal'], [/^vault-.*figma/, 'vector-nodes'], [/^vault-.*development-rules/, 'list-checks'], [/^vault-.*archive/, 'package'],
]
const withIcons = (routes, { pages = false, leaf } = {}) => routes.map((r) => {
  const group = r.children?.some((c) => !c.section)
  const icon = RAIL_ICONS[r.id] ?? r.icon ?? RAIL_ICON_RULES.find(([re]) => re.test(r.id))?.[1] ?? (r.section ? undefined : group ? 'folder' : pages ? (leaf ?? 'file') : undefined)
  return { ...r, ...(icon ? { icon } : null), ...(r.children ? { children: withIcons(r.children, { pages, leaf }) } : null) }
})

const withSections = (routes) => routes.map((r) => {
  if (r.children?.length) return { ...r, children: withSections(r.children) }
  const at = (r.path ?? '').split('?')[0]
  const sections = PAGE_SECTIONS[at]
  return sections ? { ...r, children: sections.map((x) => ({ id: `${r.id}#${x.id}`, label: x.label.replace(/\s[—·]\s\d+$/, ''), path: `${at}#${x.id}`, section: true })) } : r
})

function SpaceRail({ space, onNavigate, railMode }) {
  const { mode, setMode, unpreviewed } = useGrouping()
  const cmpRoutes = useMemo(() => componentTreeRoutes(mode, unpreviewed), [mode, unpreviewed])
  const vault = useMemo(() => admittedVaultTree(), [])
  const one = (label, routes, labelTo) => (
    <div className="shell-rail-stack">
      <ShellRail iconComponent={RailGlyph} routes={routes} basePath="/" label={label} labelTo={labelTo} onNavigate={onNavigate} />
    </div>
  )

  if (space === 'library') {
    const blocks = BLOCK_CATEGORIES.map((cat) => ({
      id: `blk-${cat}`,
      label: BLOCK_LABELS[cat] ?? labelFromSlug(cat),
      path: `/modules/category/${cat}`,
      children: BLOCKS.filter((b) => b.category === cat).map((b) => ({ id: `block-${b.key}`, label: b.title, path: `/modules/${b.key}` })),
    }))
    const apps = LAYERS.map((l) => ({
      id: `layer-${l.id}`,
      label: l.label,
      path: `/apps/layer/${l.id}`,
      children: APPS.filter((a) => a.layer === l.id).map((a) => ({ id: `app-${a.name}`, label: a.name, path: `/app/${a.name}` })),
    }))
    const sets = [
      {
        id: 'set-cards',
        label: 'Cards',
        path: '/cards',
        children: CARDS.map((c) => ({ id: `card-${c.key}`, label: c.title, path: `/cards/${c.key}` })),
      },
      ...SETS.map((x) => ({
        id: `set-${x.key}`,
        label: cleanTitle(x.title, x.key),
        path: `/sets/${x.key}`,
        children: (x.composition?.kol ?? [])
          .map((name) => COMPONENT_BY_NAME.get(name))
          .filter(Boolean)
          .map((c) => ({ id: `set-${x.key}-${c.slug}`, label: c.displayName, path: `/components/${c.slug}` })),
      })),
    ]
    const packages = TIER_ORDER.filter((tier) => PACKAGES.some((p) => p.tier === tier)).map((tier) => ({
      id: `pkg-tier-${tier}`,
      label: tierLabel(tier),
      path: tierHref(tier),
      children: PACKAGES.filter((p) => p.tier === tier).map((p) => ({ id: `pkg-${p.dir}`, label: p.pkg.name.replace('@kolkrabbi/', ''), path: packageHref(p.dir) })),
    }))
    const composition = [
      anyComponentsAdmitted() && { id: 'lib-components', label: 'Components', path: '/components', children: cmpRoutes },
      isSurfaceAdmitted('blocks') && { id: 'lib-blocks', label: 'Modules', path: '/modules', children: blocks },
      isSurfaceAdmitted('templates') && { id: 'tpl-blocks', label: 'Template blocks', path: '/templates/blocks', children: TEMPLATE_BLOCKS.map((b) => ({ id: `tpl-block-${b.slug}`, label: b.title, path: blockHref(b.slug) })) },
      isSurfaceAdmitted('templates') && { id: 'lib-templates', label: 'Templates', path: '/templates', children: TEMPLATES.map((t) => ({ id: `tpl-${t.slug}`, label: t.title, path: templateHref(t.slug) })) },
      isSurfaceAdmitted('apps') && { id: 'lib-apps', label: 'Apps', path: '/apps', children: apps },
    ].filter(Boolean)
    const collection = [
      isSurfaceAdmitted('sets') && { id: 'lib-sets', label: 'Sets', path: '/sets', children: sets },
      { id: 'lib-packages', label: 'Packages', path: '/packages', children: packages },
    ].filter(Boolean)
    return (
      <div className="shell-rail-stack">
        {anyComponentsAdmitted() && railMode !== 'icons' && railMode !== 'full' && (
          <div>
            <Link to="/components/group-by" className="shell-rail-label kol-ui-label block">Group by</Link>
            <div className="px-4 pb-3">
              <TabsRow variant="track" choice tabs={GROUP_OPTIONS} value={mode} onChange={setMode} ariaLabel="Group by" className="w-full" />
            </div>
          </div>
        )}
        <ShellRail iconComponent={RailGlyph} routes={withIcons(LOOKUP_GROUPS.map((g) => ({ id: g.id, label: g.label, path: g.path, children: rowsOf(g.items) })), { pages: true })} basePath="/" label="Lookup" labelTo={LOOKUP_ROOT} onNavigate={onNavigate} />
        {composition.length > 0 && <ShellRail iconComponent={RailGlyph} routes={withIcons(composition)} basePath="/" label="Composition" labelTo="/composition" onNavigate={onNavigate} />}
        <ShellRail iconComponent={RailGlyph} routes={withIcons(collection)} basePath="/" label="Collection" labelTo="/collection" onNavigate={onNavigate} />
      </div>
    )
  }
  if (space === 'search') {
    return one(null, withIcons(withSections(SEARCH_VIEWS.map((v) => ({ id: `search-${v.value}`, label: v.label, path: v.value === 'results' ? `${v.path}${lastSearchQuery()}` : v.path })))), '/search')
  }
  if (space === 'docs') {
    return (
      <div className="shell-rail-stack">
        <ShellRail iconComponent={RailGlyph} routes={withIcons(vault.filter((g) => g.category === 'documentation'), { pages: true })} basePath="/" label="Documentation" labelTo={categoryHref('documentation')} onNavigate={onNavigate} />
        <ShellRail iconComponent={RailGlyph} routes={withIcons(vault.filter((g) => g.category === 'operations'), { pages: true })} basePath="/" label="Operations" labelTo={categoryHref('operations')} onNavigate={onNavigate} />
      </div>
    )
  }
  if (space === 'styles') {
    return (
      <div className="shell-rail-stack">
        <ShellRail iconComponent={RailGlyph} routes={withIcons(withSections(rowsOf(DOCS_SPECIMENS.filter((x) => !x.parent))).map((r) => {
          const kids = rowsOf(DOCS_SPECIMENS.filter((x) => x.parent === r.id))
          return kids.length ? { ...r, children: [...(r.children ?? []), ...kids] } : r
        }), { pages: true })} basePath="/" label="Foundations" labelTo="/foundations" onNavigate={onNavigate} />
        <ShellRail iconComponent={RailGlyph} routes={withIcons(Object.keys(ICON_SETS).map((k) => ({ id: `icons-${k}`, label: labelFromSlug(k.replace('kol-icon-set-', '')), path: `/icons/${k}`, children: iconCategories(k).map((c) => (c.slug
          ? { id: `icons-${k}-c-${c.slug}`, label: c.name, path: `/icons/${k}/${c.slug}`, children: c.groups.map((g) => ({ id: `icons-${k}-${g.folder}`, label: g.label, path: `/icons/${k}/${g.folder}` })) }
          : { id: `icons-${k}-${c.folder}`, label: c.label, path: `/icons/${k}/${c.folder}` })) })), { pages: true, leaf: 'grid' })} basePath="/" label="Icons" labelTo="/icons" onNavigate={onNavigate} />
        <ShellRail iconComponent={RailGlyph} routes={withIcons(withSections(rowsOf(DOCS_GUIDES)), { pages: true })} basePath="/" label="Guides" labelTo="/styles/guides" onNavigate={onNavigate} />
      </div>
    )
  }
  if (space === 'development') {
    const tools = withIcons(withSections(rowsOf(DEV_TOOLS)).map((r) => (r.id === 'dev-references' ? { ...r, children: REFERENCE_TREE } : r)))
    return (
      <div className="shell-rail-stack">
        <ShellRail iconComponent={RailGlyph} routes={tools} basePath="/" label="Tools" labelTo="/development/tools" onNavigate={onNavigate} />
        <ShellRail iconComponent={RailGlyph} routes={[PHASE_LOG_ROUTE, { id: 'dev-open-questions', label: 'Open questions', path: '/development/open-questions', children: ROUNDS.map((r) => ({ id: `oq-${r.slug}`, label: `Round ${r.meta.round}`, path: roundHref(r.slug) })) }]} basePath="/" label="Records" labelTo="/development/records" onNavigate={onNavigate} />
        {import.meta.env.DEV && <ShellRail iconComponent={RailGlyph} routes={LOBBY_CHAPTERS} basePath="/" label="Lobby" labelTo={LOBBY_INDEX} onNavigate={onNavigate} />}
      </div>
    )
  }
  return one('Spaces', rowsOf(SHELL_ROUTES))
}

const REPO = 'https://github.com/Tor-Grimsson/kol-ds'
const SHOWCASE_DISPLAY = { styleDefault: 'kolbox' }

export default function ShellChrome() {
  const { pathname } = useLocation()
  const embedded = useEmbed()
  const { mode, setMode, unpreviewed, setUnpreviewed } = useGrouping()
  const [devShown, toggleDev] = useDevSpace()
  const routes = devShown ? SHELL_ROUTES : SHELL_ROUTES.filter((r) => r.id !== 'development')
  const searchItems = devShown ? SEARCH_ITEMS : SEARCH_ITEMS.filter((i) => i.space !== 'development')
  const toggleFrontmatter = useFrontmatterToggle()
  const [font, setFont] = useFontMode()

  if (embedded) {
    return (
      <main id="main" className="min-h-dvh w-full">
        <div
          className="mx-auto w-full min-w-0 max-w-[var(--kol-content-shell)]"
          style={{ padding: 'var(--kol-pad-section-y) var(--kol-pad-section-x)' }}
        >
          <Outlet />
        </div>
      </main>
    )
  }

  return (
    <ShellLayout
      display={SHOWCASE_DISPLAY}
      bar="docs"
      routes={routes}
      basePath="/"
      siteMark={<KolkrabbiWordmark />}
      isActive={isShellTabActive(pathname)}
      renderSidebar={({ activeRoute, onNavigate, mode: railMode }) => <SpaceRail space={activeRoute?.id} onNavigate={onNavigate} railMode={railMode} />}
      defaultTocContent={({ activeRoute }) => <SpaceToc space={activeRoute?.id} />}
      searchItems={searchItems}
      searchPath="/search/results"
      shortcuts={[
        { id: 'frontmatter', label: 'Frontmatter', combo: 'F', key: 'f', run: toggleFrontmatter },
        ...(import.meta.env.DEV ? [] : [{ id: 'development', label: 'Development space', combo: 'D', key: 'd', run: toggleDev }]),
      ]}
      brandLabel={({ activeRoute }) => activeRoute?.label ?? 'Design system'}
      barTools={[{ icon: 'social-github', ariaLabel: 'GitHub', onPress: () => window.open(REPO, '_blank', 'noopener,noreferrer') }]}
      settings={[{ label: 'Components', rows: [
        { id: 'group', label: 'Group by', render: () => (
          <SettingsChoice value={mode} onChange={setMode} options={GROUP_OPTIONS} />
        ) },
        { id: 'unpreviewed', label: 'Without a preview', render: () => (
          <SettingsSwitch on={unpreviewed} onChange={setUnpreviewed} label="Without a preview" />
        ) },
      ] }, { label: 'Type', rows: [
        { id: 'font', label: 'Font', type: 'choice', value: font, options: FONT_OPTIONS, onChange: setFont },
      ] }]}
    />
  )
}
