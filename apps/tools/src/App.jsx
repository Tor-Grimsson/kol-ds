import { SectionText } from '@kolkrabbi/kol-component'
import { PageShell } from '@kolkrabbi/kol-shell'
import Markdown from './markdown/App.jsx'
import Search from './search/App.jsx'
import Growth from './growth/App.jsx'
import Catalog from './catalog/App.jsx'
import Terminal from './terminal/App.jsx'

const ROOT = import.meta.env.BASE_URL.replace(/\/$/, '')
const TOOLS = [
  { path: '/markdown', label: 'Markdown', pkg: '@kolkrabbi/kol-markdown', Tool: Markdown },
  { path: '/search', label: 'Search', pkg: '@kolkrabbi/kol-search', Tool: Search },
  { path: '/growth', label: 'Growth', pkg: '@kolkrabbi/kol-growth', Tool: Growth },
  { path: '/catalog', label: 'Catalog', pkg: '@kolkrabbi/kol-shell CatalogPage', Tool: Catalog },
  { path: '/terminal', label: 'Terminal', pkg: '@kolkrabbi/kol-terminal', Tool: Terminal },
]

function Index() {
  return (
    <PageShell mode="fixed" className="gap-10 [--kol-page-header-mb:0]">
      <SectionText level="page" headline="TOOLS" />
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
