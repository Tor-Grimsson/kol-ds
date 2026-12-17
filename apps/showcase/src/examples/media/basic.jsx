import { MediaPlayer } from '@kolkrabbi/kol-component'

export const height = 384

export default function MediaBasic() {
  return <MediaPlayer className="aspect-video h-80 max-w-full overflow-hidden rounded-[var(--kol-radius-12)]" src="/samples/media/softforms-wide.mp4" poster="/samples/media/softforms-wide-poster.jpg" />
}
