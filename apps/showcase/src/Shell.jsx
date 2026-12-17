import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, useScrollSpy } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { RailRow, RailSection, RightRail, ShellLayout, SHELL_SCROLL_ROOT } from '@kolkrabbi/kol-workshop'
import { SECTIONS, hrefOf } from './catalog.js'
import { SEARCH, pageOf } from './content.js'

const REPO = 'https://github.com/Tor-Grimsson/kol-ds'
const DISPLAY = { style: false, styleDefault: 'kolbox' }
const HOME = { id: 'home', label: 'Home', path: '/', icon: 'home' }
const ROUTES = [HOME, ...SECTIONS.map(({ id, label, path, icon }) => ({ id, label, path, icon }))]
const RailList = ({ label, pages, onNavigate }) => (
  <RailSection level={1} collapsible={false} label={label}>
    <nav aria-label={label} className="shell-nav-items">
      {pages.map(({ name, href, cleared }) => <RailRow key={href} to={href} onNavigate={onNavigate} trailing={cleared && <span role="img" aria-label="Cleared" className="size-1.5 rounded-full bg-(--ui-success)" />}>{name}</RailRow>)}
    </nav>
  </RailSection>
)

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
      {sections.flatMap((s) => Object.entries(s.groups).filter(([, names]) => names.length).map(([group, names]) => (
        <RailList key={s.id + group} label={group} pages={names.map((name) => ({ name, href: hrefOf(s, name), cleared: s.components && pageOf(name).meta.status === 'cleared' }))} onNavigate={onNavigate} />
      )))}
    </div>
  )
}

/** The page's own headings, read off the page. */
function useHeadings() {
  const { pathname } = useLocation()
  const [items, setItems] = useState([])
  useEffect(() => {
    const main = document.getElementById('main')
    if (!main) return undefined
    const read = () => setItems([...main.querySelectorAll('h1, section[id] > h2, section[id] > h3[id]')].map((h) => {
      if (h.tagName === 'H1' && !h.id) h.id = 'page-top'
      return { id: h.id || h.parentElement.id, label: h.textContent.trim(), sub: h.tagName === 'H3' }
    }))
    const frame = requestAnimationFrame(read)
    return () => cancelAnimationFrame(frame)
  }, [pathname])
  return items
}

/** The card at the foot of the right rail. */
function SkillCard() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col items-start gap-2 rounded-[var(--kol-radius-12)] bg-[var(--kol-ui-field)] p-6">
      <p className="kol-ui-body text-balance text-(--kol-fg-body)! text-[length:var(--kol-ramp-size-t4)]! leading-(--kol-ramp-line-height-t4)! font-bold!">Build with KOL in Claude Code</p>
      <p className="kol-ui-body text-pretty text-(--kol-fg-body)!">The KOL skill teaches Claude the components, the tokens and how to install them.</p>
      <Button size="sm" variant="outline" className="mt-2 [--kol-btn-outline-fg:var(--kol-fg-body)] [--kol-btn-outline-bg:var(--kol-surface-primary)] [--kol-btn-outline-hover-bg:color-mix(in_srgb,var(--kol-surface-on-primary)_6%,var(--kol-surface-primary))]" onClick={() => navigate('/docs/skills')}>Get the skill</Button>
    </div>
  )
}

function PageRail() {
  const headings = useHeadings()
  const activeId = useScrollSpy(headings.map((h) => h.id), { root: SHELL_SCROLL_ROOT })
  return <RightRail title="On This Page" toc={headings} activeId={activeId} links={false} icon={IconLoader} footer={<SkillCard />} />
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
      renderSidebar={(at) => <Sidebar {...at} />}
      defaultTocContent={() => <PageRail />}
      searchItems={SEARCH}
      searchLimit={60}
      brandLabel={({ activeRoute }) => activeRoute?.label ?? 'Design system'}
      barTools={[{ icon: 'social-github', ariaLabel: 'GitHub', onPress: () => window.open(REPO, '_blank', 'noopener,noreferrer') }]}
    />
  )
}
