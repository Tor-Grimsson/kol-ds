import { MenuItem, MenuDropdownItem, IconLoader } from '@kolkrabbi/kol-component'

export function Card() {
  return <MenuItem label="Edit">{null}</MenuItem>
}

export default function MenuDropdownItemPreview() {
  return (
    <MenuItem label="Edit">
      <div className="min-w-[200px] py-1">
        <MenuDropdownItem iconLeft={<IconLoader name="cut" size={14} />} kbd="⌘X" onClick={() => {}}>
          Cut
        </MenuDropdownItem>
      </div>
    </MenuItem>
  )
}

export function examples() {
  return (
    <MenuItem label="Edit">
      <div className="min-w-[200px] py-1">
        <MenuDropdownItem iconLeft={<IconLoader name="copy" size={14} />} kbd="⌘C" onClick={() => {}}>
          Copy
        </MenuDropdownItem>
        <MenuDropdownItem iconLeft={<IconLoader name="clipboard" size={14} />} kbd="⌘V" onClick={() => {}}>
          Paste
        </MenuDropdownItem>
        <MenuDropdownItem indicator="check" onClick={() => {}}>
          Track changes
        </MenuDropdownItem>
        <MenuDropdownItem disabled onClick={() => {}}>
          Redo
        </MenuDropdownItem>
      </div>
    </MenuItem>
  )
}
