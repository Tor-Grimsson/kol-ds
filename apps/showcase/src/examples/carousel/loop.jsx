import { Carousel } from '@kolkrabbi/kol-component'

export const title = 'Loop'
export const text = 'Pass Embla\'s `loop` and the last slide leads back to the first.'

export default function CarouselLoop() {
  return (
    <Carousel className="w-full max-w-md" slideClassName="w-1/3" options={{ loop: true, align: 'start' }}>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="kol-ui-title flex aspect-square items-center justify-center rounded-[var(--kol-radius-12)] bg-ui-field text-emphasis">{n}</div>
      ))}
    </Carousel>
  )
}
