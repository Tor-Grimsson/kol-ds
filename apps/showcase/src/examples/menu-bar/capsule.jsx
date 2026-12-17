import { MenuBar } from '@kolkrabbi/kol-shell'

export const title = 'Capsule'
export const text = '`variant="capsule"` puts the same menus on a floating card, for a phone.'

const MENUS = [
  { label: 'File', items: [{ label: 'New' }, { label: 'Open' }] },
  { label: 'Edit', items: [{ label: 'Undo' }, { label: 'Redo' }] },
  { label: 'View', items: [{ label: 'Zoom in' }, { label: 'Zoom out' }] },
]

export default function MenuBarCapsule() {
  return <MenuBar variant="capsule" menus={MENUS} />
}
