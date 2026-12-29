import { useEffect, useState } from 'react'
import { ModalProvider } from '@kolkrabbi/kol-component/molecules/Modal'
import { AppClassic, PageShell } from '@kolkrabbi/kol-shell'
import { MEDIA_SETTINGS_BASE } from '@kolkrabbi/kol-component'
import MediaLibrary from '@kolkrabbi/kol-component/organisms/MediaLibrary'
import logomark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?url'
import { createFixtureClient } from 'media-fixture'
import { useFixtureMedia, useMediaTool, DEFAULTS } from 'media-fixture/wiring'
import { useSettings } from './Settings.jsx'
import { SHORTCUTS } from './lib/shortcuts.js'
import { useSubPath } from '../subpath.js'

const client = createFixtureClient()
const TITLE = 'MEDIA'

const ITEMS = [
  { icon: 'folder', path: '/browse', label: 'Browse' },
]

export default function MediaHub() {
  return <ModalProvider><App /></ModalProvider>
}

function App() {
  const [path, navigate] = useSubPath('/app/media')
  const setPrefix = (p) => navigate(`/browse${p ? `/${p}` : ''}`)
  const media = useFixtureMedia({ client, title: TITLE, setPrefix })
  const bucket = media.bucketId

  const defaultsFor = (b) => ({ ...MEDIA_SETTINGS_BASE, ...(DEFAULTS[b] ?? {}) })
  const [viewSettings, setViewSettings] = useState(() => defaultsFor(bucket))
  useEffect(() => {
    let live = true
    client.loadSettings(bucket).then((got) => live && setViewSettings({ ...defaultsFor(bucket), ...(got ?? {}) }))
    return () => { live = false }
  }, [bucket]) // eslint-disable-line react-hooks/exhaustive-deps
  const setView = (next) => { setViewSettings(next); client.saveSettings(bucket, next) }
  const resetView = () => { setViewSettings(defaultsFor(bucket)); client.saveSettings(bucket, null) }

  const settings = useSettings({ client, media, view: viewSettings, setView, resetView })
  const tool = useMediaTool({ client, media })

  const currentPath = path === '/' ? '/browse' : path
  const prefix = path.startsWith('/browse') ? path.slice('/browse'.length).replace(/^\//, '') : ''

  return (
    <AppClassic
      step="pages"
      app={{
        name: 'Media',
        subtitle: media.bucket.label,
        logomark,
        about: 'The media product on the KOL design system: a bucket, the database beside it, and the pages every KOL app has around the work.',
        links: [
          { label: 'Design system', url: 'https://ui.kolkrabbi.io' },
          { label: 'Tool alone', url: 'https://ui.kolkrabbi.io/apps/media/', text: 'apps/media' },
        ],
      }}
      items={ITEMS}
      currentPath={currentPath}
      onNavigate={navigate}
      shortcuts={SHORTCUTS}
      settings={settings}
      masthead="display"
      shell={{ pageWash: currentPath.startsWith('/browse') ? null : 'var(--kol-fg-02)' }}
    >
      <PageShell mode="fixed">
        <MediaLibrary
          variant="explorer"
          {...media.props}
          {...tool.props}
          settings={viewSettings}
          onSettingsChange={setView}
          prefix={prefix}
          onPrefix={setPrefix}
          autoFocus
          onOpenSettings={() => navigate('/settings')}
          className="gap-10 media-browse"
        />
        {tool.overlay}
      </PageShell>
    </AppClassic>
  )
}
