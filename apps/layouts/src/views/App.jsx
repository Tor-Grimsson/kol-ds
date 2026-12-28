import { ToggleGroup } from '@kolkrabbi/kol-component'
import { useSubPath } from '../subpath.js'
import CatalogLibrary from '../previews/CatalogLibrary.jsx'
import DocsHome from '../previews/DocsHome.jsx'
import EntryScreen from '../previews/EntryScreen.jsx'
import MobileScreen from '../previews/MobileScreen.jsx'
import ModuleLayout from '../previews/ModuleLayout.jsx'
import RailRack from '../previews/RailRack.jsx'
import RailSections from '../previews/RailSections.jsx'
import SignInPage from '../previews/SignInPage.jsx'

const VIEWS = { CatalogLibrary, DocsHome, EntryScreen, MobileScreen, ModuleLayout, RailRack, RailSections, SignInPage }

export default function Views() {
  const [sub, navigate] = useSubPath('/views')
  const name = VIEWS[sub.slice(1)] ? sub.slice(1) : 'CatalogLibrary'
  const View = VIEWS[name]
  return (
    <main className="min-h-dvh">
      <div className="p-6">
        <ToggleGroup ariaLabel="View" value={name} onChange={(v) => navigate(`/${v}`)} options={Object.keys(VIEWS).map((v) => ({ value: v, label: v }))} />
      </div>
      <View key={name} />
    </main>
  )
}
