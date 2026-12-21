import { MediaPlayer } from '@kolkrabbi/kol-component'

export const title = 'Audio'

export default function Example() {
  return <MediaPlayer variant="audio" className="w-full max-w-lg" src="/samples/media/casino.mp3" />
}
