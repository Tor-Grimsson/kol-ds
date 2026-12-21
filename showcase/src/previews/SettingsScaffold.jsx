import { SettingsScaffold } from '@kolkrabbi/kol-shell'
import { LabeledControl, LabeledControlSection, Switch } from '@kolkrabbi/kol-component'

export const frame = 620

const TABS = [
  { value: 'general', label: 'General', title: 'Settings', subtitle: 'How the app behaves' },
  { value: 'about', label: 'About', title: 'About', subtitle: 'Version and source' },
]

export default function SettingsScaffoldPreview() {
  return (
    <SettingsScaffold
      tabs={TABS}
      renderContent={(tab) => (tab === 'general' ? (
        <LabeledControlSection title="Playback">
          <LabeledControl label="Loop" align="end"><Switch checked onChange={() => {}} /></LabeledControl>
          <LabeledControl label="Autoplay" align="end"><Switch checked={false} onChange={() => {}} /></LabeledControl>
        </LabeledControlSection>
      ) : <p className="kol-doc-body">Version 1.0</p>)}
    />
  )
}
