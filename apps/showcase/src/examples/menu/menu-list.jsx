import { MenuList, MenuPanel } from '@kolkrabbi/kol-component'

export const title = 'MenuList'
export const text = 'The rows alone, for a list that does not float. Here in a MenuPanel.'

const ITEMS = [
  { label: 'Home', icon: 'home', current: true },
  { label: 'Files', icon: 'folder' },
  { label: 'Pictures', icon: 'image' },
  { divider: true },
  { label: 'Help', icon: 'help-circle' },
]

export default function MenuListExample() {
  return <MenuPanel className="w-56"><MenuList items={ITEMS} /></MenuPanel>
}
