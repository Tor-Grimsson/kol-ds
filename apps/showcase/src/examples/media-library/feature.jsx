import { useState } from 'react'
import { EmptyState, MediaFeature, ModalDialog, ModalProvider, RailSwitcher, SettingsSections, mediaSettingsSections, useMediaFeatureSettings } from '@kolkrabbi/kol-component'
import { BrowserTopBar, CatalogFrame } from '@kolkrabbi/kol-shell'
import { mediaClient } from '../../samples/media.js'

export const title = 'Feature'
export const text = 'MediaFeature as one place of a Chassis app. The frame names it, and its settings are rows in the app\'s own Settings.'
export const height = 480
export const fill = true

const PLACES = [{ value: 'home', icon: 'home', label: 'Home' }, { value: 'media', icon: 'image', label: 'Media' }, { value: 'drafts', icon: 'file', label: 'Drafts' }]
const KEPT = 'showcase-media'
const DEFAULTS = { columnHeight: 256 }

export default function Example() {
  const [at, setAt] = useState('media')
  const [settings, setSettings] = useState(false)
  const media = useMediaFeatureSettings(KEPT, { defaults: DEFAULTS })
  const place = PLACES.find((p) => p.value === at)
  return (
    <ModalProvider>
      <div className="flex h-[478px] w-full min-w-6xl mobile:min-w-0">
        <RailSwitcher value={at} items={PLACES} onSelect={(p) => setAt(p.value)}
          foot={[{ icon: 'settings-01', label: 'Settings', onClick: () => setSettings(true) }]} />
        <div className="h-full min-w-0 flex-1">
          <CatalogFrame>
            <BrowserTopBar crumbs={[place.label]} />
            {at === 'media'
              ? <MediaFeature client={mediaClient} storageKey={KEPT} defaults={DEFAULTS} onOpenSettings={() => setSettings(true)} settingsKey={null} searchKey={null} />
              : <EmptyState title={place.label} description="A place of your app." className="m-auto" />}
          </CatalogFrame>
        </div>
        <ModalDialog open={settings} onClose={() => setSettings(false)} title="Settings" className="flex h-[var(--kol-settings-window-h,656px)] flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto pb-4">
            <SettingsSections divided sections={mediaSettingsSections({ settings: media.settings, onChange: media.setSettings })} />
          </div>
        </ModalDialog>
      </div>
    </ModalProvider>
  )
}
