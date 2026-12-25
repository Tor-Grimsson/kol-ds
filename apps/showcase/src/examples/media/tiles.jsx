import { AudioTile } from '@kolkrabbi/kol-component'

export const title = 'AudioTile'
export const text = 'A square with the poster or the cover art, and a play button on hover. For a column of files.'

export default function Example() {
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-4">
      <AudioTile media="video" src="/samples/media/softforms.mp4" poster="/samples/media/softforms-poster.jpg" />
      <AudioTile src="/samples/media/casino.mp3" />
    </div>
  )
}
