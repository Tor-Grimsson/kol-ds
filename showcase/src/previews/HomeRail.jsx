import { HomeRail } from '@kolkrabbi/kol-component'

export const stage = 'full'

/* The rail outside a document (plan-2026-12-06-media-kolbox 10.1, kol-fxr's Home rail), the data as props */
const PLACES = [['Recents', 'clock'], ['Designs', 'file'], ['Drafts', 'file'], ['All folders', 'folder'], ['Trash', 'trash']]

export default function HomeRailPreview() {
  return (
    <div className="h-[560px]">
      <HomeRail homeMenu={[[{ label: 'Docs', icon: 'file' }]]} headAction={{ icon: 'bell', label: 'Inbox' }}
        items={PLACES.map(([label, icon], i) => ({ id: label, label, icon, selected: i === 0 }))}
        starred={[{ id: 'poster', label: 'Poster draft', icon: 'file' }]}
        accountMenu={[[{ label: 'Sign in…', icon: 'log-in' }]]} />
    </div>
  )
}
