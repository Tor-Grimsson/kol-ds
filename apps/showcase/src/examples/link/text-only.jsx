import { useRef } from 'react'
import { LinkPreview } from '@kolkrabbi/kol-framework'

export const title = 'A card without a picture'
export const text = 'Leave out `image` and the card is its title, its text and its site.'

const CARDS = {
  '#grid': { href: '#grid', title: 'The grid', text: 'Twelve columns, a 24 gutter, and how the parts sit on it.', site: 'Foundations' },
}

export default function LinkPreviewTextOnly() {
  const root = useRef(null)
  return (
    <>
      <p ref={root} className="kol-field-label max-w-xs text-(--kol-fg-body)">
        Every page is laid on <a href="#grid" className="text-(--kol-fg-emphasis) underline underline-offset-4">the grid</a>. Point at the link to see where it goes.
      </p>
      <LinkPreview root={root} links="a[href]" cardFor={(a) => CARDS[a.getAttribute('href')]} />
    </>
  )
}
