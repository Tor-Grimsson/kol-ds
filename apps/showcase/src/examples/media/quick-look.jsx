import { MediaPlayer } from '@kolkrabbi/kol-component'

export const title = 'Quick Look'
export const text = 'With a `frame` the video plays in the Quick Look window, its name and facts above it and the bar under it.'
export const height = 480

export default function MediaQuickLook() {
  return <MediaPlayer src="/samples/media/softforms.mp4" poster="/samples/media/softforms-poster.jpg" frame={{ title: 'softforms.mp4', meta: '8 MB', size: { w: 420, h: 416 } }} />
}
