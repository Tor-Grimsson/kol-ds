import { PageHeader } from '@kolkrabbi/kol-component'
import { PageShell } from '@kolkrabbi/kol-shell'
import Markdown from './markdown/App.jsx'
import Search from './search/App.jsx'
import Growth from './growth/App.jsx'
import Catalog from './catalog/App.jsx'

/* THE TOOLS APP (2026-12-05, plan-2026-12-05-brand-side-leaves-foundry-retires W3.3): the four apps that each showed one
 * package alone in the tool frame, one page each, every one as its app ran it. No router here: markdown and search mount
 * their own memory routers, which cannot sit inside another, so the first path segment picks the tool and a tool's own
 * links are plain page loads (growth keeps its pages in the path). */

const ROOT = import.meta.env.BASE_URL.replace(/\/$/, '')
const TOOLS = [
  { path: '/markdown', label: 'Markdown', pkg: '@kolkrabbi/kol-markdown', Tool: Markdown },
  { path: '/search', label: 'Search', pkg: '@kolkrabbi/kol-search', Tool: Search },
  { path: '/growth', label: 'Growth', pkg: '@kolkrabbi/kol-growth', Tool: Growth },
  { path: '/catalog', label: 'Catalog', pkg: '@kolkrabbi/kol-shell CatalogPage', Tool: Catalog },
]

function Index() {
  return (
    <PageShell mode="fixed" className="gap-10 [--kol-page-header-mb:0]">
      <PageHeader title="TOOLS" />
      <ul className="flex flex-col">
        {TOOLS.map((t) => (
          <li key={t.path} className="border-t border-fg-08 py-4">
            <a href={`${ROOT}${t.path}`} className="flex items-baseline justify-between gap-6">
              <span className="kol-doc-body text-emphasis">{t.label}</span>
              <span className="kol-mono-12 text-meta">{t.pkg}</span>
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}

export default function App() {
  const path = location.pathname.slice(ROOT.length)
  const tool = TOOLS.find((t) => path === t.path || path.startsWith(`${t.path}/`))
  return tool ? <tool.Tool /> : <Index />
}
