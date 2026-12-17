import { Carousel } from '@kolkrabbi/kol-component'

const PHOTOS = ['tt-01', 'tt-02', 'tt-03', 'tt-04', 'tt-05', 'tt-06', 'tt-07']

export const title = 'Several at a time'
export const text = 'Narrow slides show several at once, and you drag them freely. The arrows stand under the row.'
export const height = 384

export default function CarouselSeveral() {
  return (
    <Carousel className="w-full max-w-md" slideClassName="w-40">
      {PHOTOS.map((p) => (
        <img key={p} src={`/samples/photos/${p}.jpg`} alt="" draggable={false} className="aspect-3/4 w-full rounded-[var(--kol-radius-8)] object-cover" />
      ))}
    </Carousel>
  )
}
