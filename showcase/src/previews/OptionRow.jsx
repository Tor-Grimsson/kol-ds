import { useState } from 'react'
import { OptionRow, Tag, ToggleCheckbox } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export const sizes = ['md', 'xs', 'sm', 'lg']

export default function OptionRowPreview({ size = 'md' }) {
  const [on, setOn] = useState(true)
  return (
    <div className="kol-tone-grey flex flex-col w-full p-2">
      <OptionRow size={size} active icon="grid" label="Components" hint="every component, on the atomic ladder" />
      <OptionRow size={size} selected icon="folder" label="brand" />
      <OptionRow size={size} trail icon="folder" label="og" />
      <OptionRow size={size} icon="file" label="olina-productions-og.png" />
      <OptionRow size={size} icon="file" label="Poster" description="Drafts, Edited 2h ago" />
      {/* a Tag as the label, the hint beside it (kolbox draws Figma's search panel's filter row: 40, the chip 24) */}
      <OptionRow size={size} data-preview="filter" label={<Tag variant="tertiary" hash={false}>Type:</Tag>} hint="Filter by resource type" />
      {/* `leadingLabelled`: a control at the head stays reachable; `height` a row's whole height off the ramp (24 with a 24 control, 28, and 56 with a 40 picture) */}
      <OptionRow height={24} leadingLabelled leading={<ToggleCheckbox checked={on} onChange={setOn} aria-label="Blur on" />} label="Blur" />
      <OptionRow height={28} leadingLabelled leading={<ToggleCheckbox checked={on} onChange={setOn} aria-label="Drop shadow on" />} label="Drop shadow" />
      <OptionRow height={56} leading={<span className="block size-10 rounded-[var(--kol-radius-4)] bg-oq-16" />} label="Phone, portrait" description="1080 by 1920" />
    </div>
  )
}
