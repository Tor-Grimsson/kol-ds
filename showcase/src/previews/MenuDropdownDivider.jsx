import { MenuItem, MenuDropdownItem, MenuDropdownDivider } from '@kolkrabbi/kol-component'

export function Card() {
  return <MenuItem label="View">{null}</MenuItem>
}

export const showAll = 'replace'

export default function MenuDropdownDividerPreview() {
  return (
    <MenuItem label="View">
      <div className="min-w-[180px] py-1">
        <MenuDropdownItem onClick={() => {}}>Zoom in</MenuDropdownItem>
        <MenuDropdownItem onClick={() => {}}>Zoom out</MenuDropdownItem>
        <MenuDropdownDivider />
        <MenuDropdownItem onClick={() => {}}>Show grid</MenuDropdownItem>
        <MenuDropdownItem onClick={() => {}}>Show rulers</MenuDropdownItem>
      </div>
    </MenuItem>
  )
}

export function examples() {
  return (
    <MenuItem label="View">
      <div className="min-w-[180px] py-1">
        <MenuDropdownItem onClick={() => {}}>Zoom in</MenuDropdownItem>
        <MenuDropdownItem onClick={() => {}}>Zoom out</MenuDropdownItem>
        <MenuDropdownDivider />
        <MenuDropdownItem onClick={() => {}}>Show grid</MenuDropdownItem>
        <MenuDropdownItem onClick={() => {}}>Show rulers</MenuDropdownItem>
        <MenuDropdownDivider />
        <MenuDropdownItem onClick={() => {}}>Enter fullscreen</MenuDropdownItem>
      </div>
    </MenuItem>
  )
}
