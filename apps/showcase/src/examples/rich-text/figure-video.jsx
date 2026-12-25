import { Figure } from '@kolkrabbi/kol-component'

export const title = 'A video'
export const text = 'A video file in `media.file`, or a YouTube or Vimeo address in `media.url`, which plays in their own player.'
export const height = 480

export default function Example() {
  return (
    <Figure className="w-full max-w-md" media={{ file: '/samples/media/softforms.mp4', poster: '/samples/media/softforms-poster.jpg' }}
      aspect="16/9" label="Clip" caption="Soft forms, a study in light." />
  )
}
