import { Divider, MenuItem, MenuRow } from '@kolkrabbi/kol-component'

export const title = 'MenuItem'
export const text = 'One menu on its own, with any rows inside.'

export default function Example() {
  return (
    <MenuItem label="Insert" size="md">
      <MenuRow kbd="⌘T">Text</MenuRow>
      <MenuRow kbd="⌘I">Picture</MenuRow>
      <Divider ink="oq" className="kol-menu-rule" />
      <MenuRow>Table</MenuRow>
    </MenuItem>
  )
}
