import { Figure, Image } from '@kolkrabbi/kol-component'

export const title = 'A picture cropped to the frame'
export const text = 'A picture by its address, cropped to the frame `aspect` sets.'
export const height = 480

export default function Example() {
  return (
    <Figure className="w-full max-w-md" aspect="16/9" caption="The second print in the set.">
      <Image src="/samples/photos/tt-02.jpg" alt="A figure in a dark sweater" className="object-cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </Figure>
  )
}
