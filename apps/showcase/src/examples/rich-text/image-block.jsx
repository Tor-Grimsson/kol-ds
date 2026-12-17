import { ImageBlock } from '@kolkrabbi/kol-component'

export const title = 'ImageBlock'
export const text = 'A picture by its address, cropped to the frame. Takes `src`, `alt`, `label`, `caption` and `aspect`.'
export const height = 480

export default function FigureImageBlock() {
  return <ImageBlock className="w-full max-w-md" src="/samples/photos/tt-02.jpg" alt="A figure in a dark sweater" aspect="16/9" caption="The second print in the set." />
}
