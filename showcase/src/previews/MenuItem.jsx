import { MenuItem, MenuList, IconLoader } from '@kolkrabbi/kol-component'
import { CONTROL_TONES, ALIGNS, toneWrap } from '../lib/controls.js'

export function Card() {
  return <MenuItem label="File">{null}</MenuItem>
}

export const sizes = ['md', 'xs', 'sm', 'lg']
export const tones = CONTROL_TONES
export const aligns = ALIGNS

export default function MenuItemPreview({ size = 'md', tone, align = 'start' }) {
  return (
    <div className={`flex min-h-[220px] w-full items-start justify-center ${toneWrap(tone)}`}>
    <MenuItem key={align} label="File" size={size} align={align}>
      <div className="min-w-[180px] py-1">
        <MenuList dividerClassName="my-1" items={[
          { key: 'new', rowClass: null, iconLeft: <IconLoader name="file" size={14} />, label: 'New file', onClick: () => {} },
          { key: 'save', rowClass: null, iconLeft: <IconLoader name="save" size={14} />, kbd: '⌘S', label: 'Save', onClick: () => {} },
          { key: 'export', rowClass: null, iconLeft: <IconLoader name="download" size={14} />, label: 'Export…', onClick: () => {} },
          { divider: true, key: 'd' },
          { key: 'delete', rowClass: null, iconLeft: <IconLoader name="trash" size={14} />, disabled: true, label: 'Delete', onClick: () => {} },
        ]} />
      </div>
    </MenuItem>
    </div>
  )
}
