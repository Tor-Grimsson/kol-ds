import { useEffect } from 'react'
import { MediaFeature, ModalProvider, useMediaFeatureSettings } from '@kolkrabbi/kol-component'
import { mediaConfig } from './features.js'
import { useShell } from './Shell.jsx'

const VIEWS = [['columns', 'Columns', 'columns'], ['rows', 'Rows', 'row'], ['grid', 'Grid', 'grid']]

/**
 * FolioMedia: the Media place, kol-component's MediaFeature on the client the host handed `<Folio media>`. Its settings are
 * rows in Folio's Settings window (Chrome.jsx) and its views a menu in the main menu, both while the place is on screen.
 * Command K stays Folio's.
 */
export default function FolioMedia() {
  const { menus, openSettings } = useShell()
  const media = mediaConfig()
  const { settings, setSettings } = useMediaFeatureSettings(media.storageKey, media)
  useEffect(() => {
    menus.current = [{ label: 'Media', groups: [{ rows: VIEWS.map(([view, label, icon]) => ({ label, icon, check: settings.view === view, run: () => setSettings({ ...settings, view }) })) }] }]
    return () => { menus.current = [] }
  })
  return <ModalProvider><MediaFeature {...media} onOpenSettings={openSettings} searchKey={null} /></ModalProvider>
}
