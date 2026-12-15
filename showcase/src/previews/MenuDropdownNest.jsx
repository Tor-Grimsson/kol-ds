import { MenuItem, MenuDropdownItem, MenuDropdownNest, IconLoader } from '@kolkrabbi/kol-component'

export const variants = ['accordion', 'flyout']

export function Card() {
  return <MenuItem label="Insert">{null}</MenuItem>
}

const PRESETS = Array.from({ length: 40 }, (_, i) => `Preset ${String(i + 1).padStart(2, '0')}`)

export default function MenuDropdownNestPreview({ variant = 'accordion' }) {
  const flyout = variant === 'flyout'
  return (
    <MenuItem key={variant} label="Insert">
      <div className="min-w-[200px] py-1">
        <MenuDropdownItem onClick={() => {}}>Text block</MenuDropdownItem>
        <MenuDropdownNest flyout={flyout} iconLeft={<IconLoader name="image" size={14} />} label="Media">
          <MenuDropdownItem onClick={() => {}}>Image</MenuDropdownItem>
          <MenuDropdownItem onClick={() => {}}>Video</MenuDropdownItem>
          <MenuDropdownItem onClick={() => {}}>Embed</MenuDropdownItem>
        </MenuDropdownNest>
      </div>
    </MenuItem>
  )
}

export function examples({ variant = 'accordion' }) {
  const flyout = variant === 'flyout'
  return (
    <MenuItem key={variant} label="Insert">
      <div className="min-w-[200px] py-1">
        <MenuDropdownNest flyout={flyout} iconLeft={<IconLoader name="folder" size={14} />} label="Layout">
          <MenuDropdownItem onClick={() => {}}>Columns</MenuDropdownItem>
          <MenuDropdownItem onClick={() => {}}>Divider</MenuDropdownItem>
          {flyout && (
            <MenuDropdownNest flyout scroll label="Presets">
              {PRESETS.map((p) => <MenuDropdownItem key={p} onClick={() => {}}>{p}</MenuDropdownItem>)}
            </MenuDropdownNest>
          )}
        </MenuDropdownNest>
      </div>
    </MenuItem>
  )
}
