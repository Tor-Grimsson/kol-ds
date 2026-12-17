import { Avatar, AvatarGroup } from '@kolkrabbi/kol-component'

export default function AvatarBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-12">
      <Avatar initial="TG" src="/samples/photos/torg-thg-02.jpg" alt="Tor" />
      <Avatar initial="NK" dot />
      <AvatarGroup max={3}>
        <Avatar initial="TG" src="/samples/photos/torg-thg-02.jpg" alt="Tor" />
        <Avatar initial="TG" src="/samples/photos/torg-thg-07.jpg" alt="Tor" />
        <Avatar initial="TG" src="/samples/photos/torg-thg-08.jpg" alt="Tor" />
        <Avatar initial="NK" />
        <Avatar initial="JS" />
        <Avatar initial="B" />
      </AvatarGroup>
    </div>
  )
}
