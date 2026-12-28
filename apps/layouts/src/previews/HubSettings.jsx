import { LabeledControl, LabeledControlSection } from '@kolkrabbi/kol-component'
import { HubSettings } from '@kolkrabbi/kol-shell'

export const frame = 720

export const stage = 'full'

const SHORTCUTS = [
  { section: 'Navigate', items: [{ id: 'home', label: 'Home, then the rail', combo: '⌥ 1–9' }, { id: 'settings', label: 'Settings', combo: ',' }] },
  { section: 'Help', items: [{ id: 'sheet', label: 'Shortcuts sheet', combo: 'S' }] },
]

export const tones = ['sunken', 'default', 'primary', 'secondary', 'inverted', 'outline', 'ghost']

export default function HubSettingsPreview({ tone = 'sunken' }) {
  return (
    <HubSettings
      tone={tone}
      app={{ name: 'Shell', about: 'The reference for the Hub.', links: [{ label: 'Design system', url: 'https://ui.kolkrabbi.io' }] }}
      shortcuts={SHORTCUTS}
      content={(
        <LabeledControlSection label="General">
          <LabeledControl label="Placeholder" align="fill"><span className="text-fg-32 kol-helper-12">The app's own sections</span></LabeledControl>
        </LabeledControlSection>
      )}
    />
  )
}
