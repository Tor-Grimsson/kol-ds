import { Tag } from '@kolkrabbi/kol-component'

export const title = 'Counts'
export const text = 'Show how many there are with `count`. `hash={false}` drops the #.'

export default function TagCount() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Tag hash={false} count={12} onClick={() => {}}>Posters</Tag>
      <Tag hash={false} count={4} onClick={() => {}}>Books</Tag>
    </div>
  )
}
