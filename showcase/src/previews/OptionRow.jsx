import { useState } from 'react'
import { OptionRow, Tag, ToggleCheckbox } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export const sizes = ['md', 'xs', 'sm', 'lg']

export default function OptionRowPreview({ size = 'md' }) {
  return (
    <div className="kol-tone-grey flex flex-col w-full p-2">
      <OptionRow size={size} active icon="grid" label="Components" hint="every component, on the atomic ladder" />
    </div>
  )
}

export function examples({ size = 'md' }) {
  const [on, setOn] = useState(true)
  return (
    <div className="kol-tone-grey flex flex-col w-full p-2">
      <OptionRow size={size} selected icon="folder" label="brand" />
      <OptionRow size={size} trail icon="folder" label="og" />
      <OptionRow size={size} icon="file" label="olina-productions-og.png" />
      <OptionRow size={size} icon="file" label="Poster" description="Drafts, Edited 2h ago" />
      <OptionRow size={size} data-preview="filter" label={<Tag variant="tertiary" hash={false}>Type:</Tag>} hint="Filter by resource type" />
      <OptionRow height={24} leadingLabelled leading={<ToggleCheckbox checked={on} onChange={setOn} aria-label="Blur on" />} label="Blur" />
      <OptionRow height={28} leadingLabelled leading={<ToggleCheckbox checked={on} onChange={setOn} aria-label="Drop shadow on" />} label="Drop shadow" />
      <OptionRow height={56} leading={<span className="block size-10 rounded-[var(--kol-radius-4)] bg-oq-16" />} label="Phone, portrait" description="1080 by 1920" />
    </div>
  )
}
