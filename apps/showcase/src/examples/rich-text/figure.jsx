import { Figure } from '@kolkrabbi/kol-component'

export const title = 'A picture with a caption'
export const text = 'A picture or a video in a long text, with a label over it and a caption under it. For a picture or a video alone, ImageBlock and VideoBlock put one in a Figure for you.'
export const height = 480

export default function FigureBasic() {
  return (
    <Figure className="w-full max-w-md" label="Plate 3" caption="Opening night, shot on film in the small room.">
      <img src="/samples/photos/tt-03.jpg" alt="" className="size-full object-cover" />
    </Figure>
  )
}
