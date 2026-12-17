import { Tag } from '@kolkrabbi/kol-component'

export const title = 'Tags'

export default function TagBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {['print', 'screen', 'type'].map((name) => (
        <Tag key={name}>{name}</Tag>
      ))}
    </div>
  )
}
