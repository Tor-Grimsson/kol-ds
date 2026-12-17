import { useState } from 'react'
import { Tag } from '@kolkrabbi/kol-component'

export const title = 'Removable'
export const text = 'Pass `onRemove` and the tag gets an x.'

export default function TagRemove() {
  const [tags, setTags] = useState(['print', 'screen', 'type'])

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {tags.map((name) => (
        <Tag key={name} onRemove={() => setTags(tags.filter((t) => t !== name))}>
          {name}
        </Tag>
      ))}
    </div>
  )
}
