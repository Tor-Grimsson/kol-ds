import { useEffect, useState } from 'react'
import { SectionText, ButtonGroup } from '@kolkrabbi/kol-component'
import { PageShell } from '@kolkrabbi/kol-shell'
import Parametric from './pages/Parametric.jsx'
import AppControls from './pages/AppControls.jsx'
import Compositions from './pages/Compositions.jsx'
import Menus from './pages/Menus.jsx'
import MenuMap from './pages/MenuMap.jsx'
import FxrParts from './pages/FxrParts.jsx'

const PAGES = [
  { value: 'parametric', label: 'Parametric', Page: Parametric },
  { value: 'app', label: 'App controls', Page: AppControls },
  { value: 'menus', label: 'Menus', Page: Menus },
  { value: 'menu-map', label: 'Menu map', Page: MenuMap },
  { value: 'fxr-parts', label: 'fxr parts', Page: FxrParts },
  { value: 'compositions', label: 'Compositions', Page: Compositions },
]
const parse = () => PAGES.find((p) => `#${p.value}` === location.hash)?.value ?? 'parametric'

export default function App() {
  const [page, setPage] = useState(parse)
  useEffect(() => {
    const on = () => setPage(parse())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = (v) => { location.hash = v === 'parametric' ? '' : v; setPage(v) }
  const { Page } = PAGES.find((p) => p.value === page)

  return (
    <PageShell className="gap-10 [--kol-page-header-mb:0]">
      <SectionText level="page" headline="CONTROLS" actions={<ButtonGroup layout="joined" value={page} onChange={go} options={PAGES} />} />
      <Page />
    </PageShell>
  )
}
