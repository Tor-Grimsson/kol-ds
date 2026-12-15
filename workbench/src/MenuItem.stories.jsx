import { MenuItem, MenuRow, MenuDropdownDivider, MenuDropdownNest, IconLoader } from '@kolkrabbi/kol-component'

export const FileMenu = () => (
  <MenuItem label="File">
    <div className="py-1 w-[220px]">
      <MenuRow onClick={() => {}} shortcut="⌘S">Save</MenuRow>
      <MenuRow onClick={() => {}} shortcut="⇧⌘S">Save as…</MenuRow>
      <MenuRow onClick={() => {}} shortcut={<IconLoader name="check" size={11} />}>Autosave</MenuRow>
      <MenuDropdownDivider />
      <MenuDropdownNest iconLeft={<IconLoader name="arrow-right" size={14} />} label="Export">
        <MenuRow onClick={() => {}}>Export SVG</MenuRow>
        <MenuRow onClick={() => {}}>Export PNG</MenuRow>
      </MenuDropdownNest>
      <MenuDropdownDivider />
      <MenuRow onClick={() => {}} iconLeft={<IconLoader name="trash" size={14} />} disabled>Delete</MenuRow>
    </div>
  </MenuItem>
)

export const AlignEnd = () => (
  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
    <MenuItem label="Templates" align="end">
      <div className="py-1 w-[200px]">
        <MenuRow onClick={() => {}}>Blank</MenuRow>
        <MenuRow onClick={() => {}}>Poster</MenuRow>
        <MenuRow onClick={() => {}}>Social</MenuRow>
      </div>
    </MenuItem>
  </div>
)
