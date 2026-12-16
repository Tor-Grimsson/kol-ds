import { HomeRail } from '@kolkrabbi/kol-component'
import { useThemeAction } from '@kolkrabbi/kol-shell'

export const frame = 720

export const stage = 'full'

const PLACES = [['Recents', 'clock'], ['Designs', 'file'], ['Drafts', 'file'], ['All folders', 'folder'], ['Trash', 'trash']]

export default function HomeRailPreview() {
  const themeAction = useThemeAction()
  return (
    <div className="h-dvh">
      <HomeRail homeMenu={[[{ label: 'Docs', icon: 'file' }]]} headAction={themeAction}
        items={PLACES.map(([label, icon], i) => ({ id: label, label, icon, selected: i === 0 }))}
        starred={[{ id: 'poster', label: 'Poster draft', icon: 'file' }]}
        accountMenu={[[{ label: 'Sign in…', icon: 'log-in' }]]} />
    </div>
  )
}
