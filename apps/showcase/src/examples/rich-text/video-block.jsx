import { VideoBlock } from '@kolkrabbi/kol-component'

export const title = 'VideoBlock'
export const text = 'A video file, or a YouTube or Vimeo address in `url`, which plays in their own player.'
export const height = 480

export default function FigureVideoBlock() {
  return <VideoBlock className="w-full max-w-md" file="/samples/media/softforms.mp4" poster="/samples/media/softforms-poster.jpg" aspect="16/9" label="Clip" caption="Soft forms, a study in light." />
}
