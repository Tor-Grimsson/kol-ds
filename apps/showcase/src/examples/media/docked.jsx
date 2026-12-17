import { MediaPlayer } from '@kolkrabbi/kol-component'

export const title = 'Bar under the video'
export const text = 'With `docked` the bar sits under the picture, in the page\'s colors.'
export const height = 480

export default function MediaDocked() {
  return <MediaPlayer docked className="w-full max-w-75" src="/samples/media/softforms.mp4" poster="/samples/media/softforms-poster.jpg" />
}
