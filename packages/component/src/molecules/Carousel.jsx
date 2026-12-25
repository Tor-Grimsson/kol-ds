import { Children, useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Button from '../atoms/Button.jsx'

/**
 * Carousel — A row of slides to drag or step. A row of slides that you drag or step through with two arrows.
 *
 * @param {ReactNode}                children          the slides, one per child
 * @param {string}                   [slideClassName]  classes on every slide, such as a width: `w-full` for one at a time, `w-1/3` for three
 * @param {'xs'|'sm'|'md'|'lg'}      [size='md']       the arrows: 24, 28, 32 or 40 high
 * @param {boolean}                  [sides=false]     a round arrow on each side of the slides, in place of the two under them
 * @param {Function}                 [nav]             your own arrows in place of the two under the slides: `({ prev, next, canPrev, canNext }) => node`
 * @param {Object}                   [options]         Embla's options, such as `{ loop: true }`
 * @param {string}                   [className]       extra classes
 */
export default function Carousel({ children, options = { align: 'start', loop: false, dragFree: true, containScroll: 'trimSnaps' }, slideClassName = '', size = 'md', sides = false, nav, className = '' }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(options)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const onSelect = useCallback((api) => {
    setCanPrev(api.canScrollPrev())
    setCanNext(api.canScrollNext())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    onSelect(emblaApi)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect])

  const slides = Children.toArray(children)

  const prev = <Button variant="primary" size={size} radius={sides ? 'full' : 'sm'} iconOnly="chevron-left" aria-label="Previous" disabled={!canPrev} onClick={() => emblaApi?.scrollPrev()} />
  const next = <Button variant="primary" size={size} radius={sides ? 'full' : 'sm'} iconOnly="chevron-right" aria-label="Next" disabled={!canNext} onClick={() => emblaApi?.scrollNext()} />
  const viewport = (
    <div className={`kol-embla-viewport${sides ? ' min-w-0 flex-1' : ''}`} ref={emblaRef}>
      <div className="kol-embla-container">
        {slides.map((child, i) => (
          <div key={i} className={`kol-embla-slide ${slideClassName}`.trim()}>{child}</div>
        ))}
      </div>
    </div>
  )

  if (sides) return <div className={`kol-embla flex items-center gap-4 ${className}`.trim()}>{prev}{viewport}{next}</div>
  return (
    <div className={`kol-embla ${className}`.trim()}>
      {viewport}
      {nav ? nav({ prev: () => emblaApi?.scrollPrev(), next: () => emblaApi?.scrollNext(), canPrev, canNext }) : <div className="kol-embla-controls">{prev}{next}</div>}
    </div>
  )
}
