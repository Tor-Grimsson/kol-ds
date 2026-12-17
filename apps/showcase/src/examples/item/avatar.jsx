import { Avatar, Button, Item } from '@kolkrabbi/kol-component'

export const title = 'Avatar'
export const text = 'Put an Avatar in `media` for a person.'

const PEOPLE = [
  { name: 'Nora Berg', mail: 'nora@example.com', src: '/samples/photos/tt-01.jpg', initial: 'NB' },
  { name: 'Jon Sund', mail: 'jon@example.com', initial: 'JS' },
]

export default function ItemAvatar() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {PEOPLE.map((p) => (
        <Item key={p.mail} filled media={<Avatar size="md" src={p.src} initial={p.initial} alt="" />} title={p.name} description={p.mail}
          actions={<Button size="md" variant="ghost" iconOnly="plus" aria-label={`Invite ${p.name}`} />} />
      ))}
    </div>
  )
}
