import { MenuItem, MenuRow, MenuDivider } from '@kolkrabbi/kol-component'

export const title = 'MenuItem'
export const text = 'One menu on its own, with any rows inside.'

export default function MenuItemExample() {
  return (
    <MenuItem label="Insert" size="md">
      <MenuRow kbd="⌘T">Text</MenuRow>
      <MenuRow kbd="⌘I">Picture</MenuRow>
      <MenuDivider className="kol-menu-rule" />
      <MenuRow>Table</MenuRow>
    </MenuItem>
  )
}
