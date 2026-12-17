import { MediaPlayer } from '@kolkrabbi/kol-component'

export const title = 'Audio'

export default function MediaAudio() {
  return <MediaPlayer variant="audio" className="w-full max-w-lg" src="/samples/media/casino.mp3" />
}
