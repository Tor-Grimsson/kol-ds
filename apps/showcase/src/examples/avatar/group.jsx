import { Avatar, AvatarGroup } from '@kolkrabbi/kol-component'

export const title = 'AvatarGroup'
export const text = 'Overlaps the avatars in it. With `max`, the rest are counted in the last disc.'

export default function AvatarGroupExample() {
  return (
    <div className="flex flex-col items-center gap-6">
      <AvatarGroup>
        <Avatar initial="TG" src="/samples/photos/torg-thg-02.jpg" alt="Tor" />
        <Avatar initial="NK" />
        <Avatar initial="JS" />
      </AvatarGroup>
      <AvatarGroup max={2} size="md">
        <Avatar initial="TG" src="/samples/photos/torg-thg-08.jpg" alt="Tor" />
        <Avatar initial="TG" src="/samples/photos/torg-thg-07.jpg" alt="Tor" />
        <Avatar initial="NK" />
        <Avatar initial="JS" />
        <Avatar initial="B" />
        <Avatar initial="RM" />
      </AvatarGroup>
    </div>
  )
}
