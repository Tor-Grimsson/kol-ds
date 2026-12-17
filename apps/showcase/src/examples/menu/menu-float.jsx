import { MenuFloat, MenuFloatRows } from '@kolkrabbi/kol-component'

export const title = 'MenuFloat'
export const text = 'Large rows for a floating menu. A row with `sub` opens its level in place, under a back row.'

const ACTIONS = [
  { label: 'New', icon: 'plus', sub: [{ label: 'File', icon: 'file' }, { label: 'Folder', icon: 'folder' }] },
  { label: 'Share', icon: 'share' },
  { label: 'Download', icon: 'download' },
]

export default function MenuFloatExample() {
  return (
    <div className="kol-more-sheet flex w-64 flex-col">
      <MenuFloat onLeaf={() => {}}><MenuFloatRows actions={ACTIONS} /></MenuFloat>
    </div>
  )
}
