import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button, NavGroup, NavRow, useScrollSpy } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { RightRail, ShellLayout, SHELL_SCROLL_ROOT } from '@kolkrabbi/kol-shell'
import { SECTIONS, hrefOf, namesOf } from './catalog.js'
import { SEARCH, pageOf } from './content.js'
import { ICONS_ALL, ICON_GROUPS } from './icons.js'

const REPO = 'https://github.com/Tor-Grimsson/kol-ds'
const DISPLAY = { style: false, styleDefault: 'kolbox' }
const HOME = { id: 'home', label: 'Home', path: '/', icon: 'home' }
const ROUTES = [HOME, ...SECTIONS.map(({ id, label, path, icon }) => ({ id, label, path, icon }))]
/** A group of the rail: its `pages`, or `groups` of them, each a NavGroup that is open while you are on one of its pages. */
const RailList = ({ label, pages = [], groups = [], onNavigate }) => {
  const { pathname } = useLocation()
  const row = ({ name, href, cleared, count, selected = pathname === href }) => <NavRow key={href} href={href} linkComponent={Link} selected={selected} onClick={onNavigate} label={name} count={count} trailing={cleared && <span role="img" aria-label="Cleared" className="size-1.5 rounded-full bg-(--ui-success)" />} />
  return (
  <NavRow heading fold={false} label={label}>
    <nav aria-label={label} className="shell-nav-items">
      {pages.map(row)}
      {groups.map((g) => {
        const here = g.pages.some((p) => p.href === pathname)
        return <NavGroup key={`${g.label}${here ? ' here' : ''}`} label={g.label} count={g.pages.length} defaultOpen={here}>{g.pages.map(row)}</NavGroup>
      })}
    </nav>
  </NavRow>
  )
}

/** The Icons page's index: All, then each group with its count. */
function IconIndex({ onNavigate }) {
  const { pathname, search } = useLocation()
  const group = pathname === '/icons' ? new URLSearchParams(search).get('group') : undefined
  return <RailList label="Groups" onNavigate={onNavigate} pages={[
    { name: 'All', href: '/icons', count: ICONS_ALL.length, selected: group === null },
    ...ICON_GROUPS.map(({ id, label, count }) => ({ name: label, href: `/icons?group=${id}`, count, selected: group === id })),
  ]} />
}

/** The left column lists the section you are in, a label over each group that holds a page. The phone's menu (it passes
 *  `onNavigate`) lists the header's tabs, then every section. */
function Sidebar({ activeRoute, onNavigate }) {
  const sections = onNavigate ? SECTIONS : SECTIONS.filter((s) => s.id === activeRoute?.id)
  const { pathname } = useLocation()
  const stack = useRef(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const row = stack.current?.querySelector('[aria-current="page"]')
      let list = row?.parentElement
      while (list && !(list.scrollHeight > list.clientHeight && /auto|scroll/.test(getComputedStyle(list).overflowY))) list = list.parentElement
      if (!row || !list) return
      const r = row.getBoundingClientRect(), l = list.getBoundingClientRect()
      if (r.top < l.top + 48 || r.bottom > l.bottom - 48) list.scrollTop += r.top - l.top - (l.height - r.height) / 2
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])
  return (
    <div ref={stack} className="shell-rail-stack">
      {onNavigate && <RailList label="Menu" pages={ROUTES.map(({ label, path }) => ({ name: label, href: path }))} onNavigate={onNavigate} />}
      {activeRoute?.id === 'icons' && <IconIndex onNavigate={onNavigate} />}
      {sections.flatMap((s) => {
        const rows = (names) => names.map((name) => ({ name, href: hrefOf(s, name), cleared: s.components && pageOf(name).meta.status === 'cleared' }))
        return Object.entries(s.groups).filter(([, names]) => namesOf(names).length).map(([group, names]) => (Array.isArray(names)
          ? <RailList key={s.id + group} label={group} pages={rows(names)} onNavigate={onNavigate} />
          : <RailList key={s.id + group} label={group} groups={Object.entries(names).map(([sub, under]) => ({ label: sub, pages: rows(under) }))} onNavigate={onNavigate} />))
      })}
    </div>
  )
}

const placesOf = ({ activeRoute }) => [
  { id: 'menu', label: 'Menu', items: ROUTES.map((r) => ({ ...r, selected: r.id === activeRoute?.id })) },
  ...(activeRoute?.id === 'icons' ? [{ id: 'groups', label: 'Groups', items: [{ id: 'all', label: 'All', path: '/icons', count: ICONS_ALL.length, selected: false }, ...ICON_GROUPS.map(({ id, label, count }) => ({ id, label, count, path: `/icons?group=${id}` }))] }] : []),
  ...SECTIONS.flatMap((s) => Object.entries(s.groups).filter(([, names]) => namesOf(names).length).map(([group, names]) => ({ id: s.id + group, label: group, items: namesOf(names).map((name) => ({ id: name, label: name, path: hrefOf(s, name) })) }))),
]

/** The page's own headings, read off the page. One that stands over a preview says so with `data-preview`. */
function useHeadings() {
  const { pathname } = useLocation()
  const [items, setItems] = useState([])
  useEffect(() => {
    const main = document.getElementById('main')
    if (!main) return undefined
    const read = () => setItems([main.querySelector('h1'), ...main.querySelectorAll('section[id] > h2, section[id] > h3[id]')].filter(Boolean).map((h) => {
      if (h.tagName === 'H1' && !h.id) h.id = 'page-top'
      return { id: h.id || h.parentElement.id, label: h.textContent.trim(), sub: h.tagName === 'H3', preview: h.dataset.preview != null }
    }))
    const frame = requestAnimationFrame(read)
    return () => cancelAnimationFrame(frame)
  }, [pathname])
  return items
}

/** The card at the foot of the right rail. */
export function SkillCard() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col items-start gap-2 rounded-[var(--kol-radius-12)] bg-[var(--kol-ui-field)] p-6">
      <p className="kol-ui-body text-balance text-(--kol-fg-body)! text-[length:var(--kol-ramp-size-t4)]! leading-(--kol-ramp-line-height-t4)! font-bold!">Build with KOL in Claude Code</p>
      <p className="kol-ui-body text-pretty text-(--kol-fg-body)!">The KOL skill teaches Claude the components, the tokens and how to install them.</p>
      <Button size="sm" variant="outline" className="mt-2 [--kol-btn-outline-fg:var(--kol-fg-body)] [--kol-btn-outline-bg:var(--kol-surface-primary)]" onClick={() => navigate('/docs/skills')}>Get the skill</Button>
    </div>
  )
}

function PageRail() {
  const headings = useHeadings()
  const activeId = useScrollSpy(headings.map((h) => h.id), { root: SHELL_SCROLL_ROOT })
  const toc = headings.map(({ preview, label, ...h }) => ({ ...h, label: preview ? <span data-preview>{label}</span> : label }))
  return <RightRail title="On This Page" toc={toc} activeId={activeId} links={false} icon={IconLoader} footer={<SkillCard />} />
}

export default function Shell() {
  const { pathname } = useLocation()
  return (
    <ShellLayout
      bar="site"
      display={DISPLAY}
      routes={ROUTES}
      basePath="/"
      isActive={(href) => pathname === href || pathname.startsWith(`${href}/`)}
      places={placesOf}
      renderSidebar={(at) => <Sidebar {...at} />}
      defaultTocContent={() => <PageRail />}
      searchItems={SEARCH}
      searchLimit={60}
      brandLabel={({ activeRoute }) => activeRoute?.label ?? 'Design system'}
      barTools={[{ icon: 'social-github', ariaLabel: 'GitHub', onPress: () => window.open(REPO, '_blank', 'noopener,noreferrer') }]}
    />
  )
}
