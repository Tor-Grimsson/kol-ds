import { Carousel } from '@kolkrabbi/kol-component'

export const height = 384

const PHOTOS = ['tt-01', 'tt-02', 'tt-03', 'tt-04', 'tt-05']

export default function CarouselBasic() {
  return (
    <Carousel sides className="w-full max-w-lg" slideClassName="w-full" options={{ align: 'start' }}>
      {PHOTOS.map((p) => (
        <img key={p} src={`/samples/photos/${p}.jpg`} alt="" draggable={false} className="aspect-4/3 w-full rounded-[var(--kol-radius-12)] object-cover" />
      ))}
    </Carousel>
  )
}
