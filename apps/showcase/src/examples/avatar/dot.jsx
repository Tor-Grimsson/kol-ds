import { Avatar } from '@kolkrabbi/kol-component'

export const title = 'Dot'
export const text = 'Pass `dot` to show that someone is online.'

export default function AvatarDot() {
  return (
    <div className="flex items-center gap-4">
      <Avatar initial="TG" src="/samples/photos/torg-thg-02.jpg" alt="Tor" dot />
      <Avatar initial="NK" size="md" dot />
      <Avatar initial="TG" src="/samples/photos/torg-thg-07.jpg" alt="Tor" size="lg" dot />
    </div>
  )
}
