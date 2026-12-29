import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MOVED, SECTIONS, hrefOf, laterIn, pagesIn } from './catalog.js'
import ComponentPage from './ComponentPage.jsx'
import EmptyPage from './EmptyPage.jsx'
import Home from './Home.jsx'
import SectionPage from './SectionPage.jsx'
import Shell from './Shell.jsx'
import StatesPage from './StatesPage.jsx'
import BlockPage from './blocks/BlockPage.jsx'
import CliPage, { PROGRAMS } from './pages/CliPage.jsx'
import DarkMode from './pages/DarkMode.jsx'
import Figma from './pages/Figma.jsx'
import IconsPage from './pages/IconsPage.jsx'
import Installation from './pages/Installation.jsx'
import Skills from './pages/Skills.jsx'
import ThemePage, { THEME } from './pages/ThemePage.jsx'
import TypePage, { TYPE } from './pages/TypePage.jsx'

const DEMOS = import.meta.env.DEV ? Object.entries(import.meta.glob('../../../_local/reference/*.jsx')).map(([file, load]) => ({ path: `/demo/${file.split('/').pop().replace('.jsx', '')}`, Page: lazy(load) })) : []
const each = (names, Page) => Object.fromEntries(names.map((name) => [name, Page]))
const OWN = {
  States: StatesPage, Installation, 'Dark mode': DarkMode, Skills, Figma,
  ...each(Object.keys(THEME), ThemePage), ...each(Object.keys(TYPE), TypePage),
  ...each(Object.keys(PROGRAMS), CliPage),
}
const pageFor = (section, name) => (section.components ? ComponentPage : OWN[name] ?? (section.id === 'docs' ? EmptyPage : BlockPage))

export default function App() {
  return (
    <Routes>
      {DEMOS.map(({ path, Page }) => <Route key={path} path={path} element={<Suspense><Page /></Suspense>} />)}
      <Route element={<Shell />}>
        <Route path="/" element={<Home />} />
        {SECTIONS.map((s) => <Route key={s.id} path={s.path} element={s.id === 'icons' ? <IconsPage /> : <SectionPage key={s.id} section={s} />} />)}
        {SECTIONS.flatMap((s) => [...pagesIn(s), ...laterIn(s)].map(({ name }) => {
          const Page = pageFor(s, name)
          return <Route key={s.id + name} path={hrefOf(s, name)} element={<Page key={name} name={name} />} />
        }))}
        {Object.entries(MOVED).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
