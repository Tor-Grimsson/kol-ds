import { useRef } from 'react'
import { LinkPreview } from '@kolkrabbi/kol-framework'

export const fill = true
export const height = 384

const CARDS = {
  '#film': { href: '#film', title: 'Soft forms', text: 'A short film about light falling on cloth, shot in one afternoon.', site: 'Films', image: '/samples/media/softforms-poster.jpg' },
  '#grid': { href: '#grid', title: 'The grid', text: 'Twelve columns, a 24 gutter, and how the parts sit on it.', site: 'Foundations', image: '/samples/photos/tt-05.jpg', variant: 'row' },
}

export default function LinkPreviewThumbnail() {
  const root = useRef(null)
  return (
    <div ref={root} className="flex h-96 w-full justify-center p-8">
      <p className="kol-field-label max-w-sm text-(--kol-fg-body)">
        This month we finished <a href="#film" className="text-(--kol-fg-emphasis) underline underline-offset-4">the film</a> and the prints, each laid on <a href="#grid" className="text-(--kol-fg-emphasis) underline underline-offset-4">the grid</a>. Point at a link to see where it goes.
      </p>
      <LinkPreview root={root} bounds={root} links="a[href]" cardFor={(a) => CARDS[a.getAttribute('href')]} />
    </div>
  )
}
