import { AudioTile, VideoTile } from '@kolkrabbi/kol-component'

export const title = 'VideoTile and AudioTile'
export const text = 'A square with the poster or the cover art, and a play button on hover. For a column of files.'

export default function MediaTiles() {
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-4">
      <VideoTile src="/samples/media/softforms.mp4" poster="/samples/media/softforms-poster.jpg" />
      <AudioTile src="/samples/media/casino.mp3" />
    </div>
  )
}
