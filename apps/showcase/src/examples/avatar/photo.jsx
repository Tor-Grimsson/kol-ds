import { Avatar } from '@kolkrabbi/kol-component'

export const title = 'Photo'
export const text = 'Pass `src` for a photo. The letters show until it loads, and stay if it does not.'

export default function AvatarPhoto() {
  return <Avatar initial="TG" src="/samples/photos/torg-thg-08.jpg" alt="Tor" size="lg" />
}
