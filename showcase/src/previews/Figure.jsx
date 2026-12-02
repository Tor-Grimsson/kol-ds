import { Figure } from '@kolkrabbi/kol-component'

export const stage = 'md'

const art = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300"><rect width="500" height="300" fill="#1d1d21"/><circle cx="250" cy="150" r="90" fill="none" stroke="#8a8a94" stroke-width="1.5"/><line x1="0" y1="150" x2="500" y2="150" stroke="#3a3a41" stroke-width="1"/></svg>',
)}`

export const variants = ['default', 'image']

export default function FigurePreview({ variant = 'default' }) {
  /* image (Folio's figure, drawn by `src` since plan-2026-11-29-one-set-fold W5): the image on its hairline, the caption under it */
  if (variant === 'image') return <div data-reader-theme="light" className="w-full bg-[var(--kol-reader-paper)] p-6 leading-[1.21] text-[var(--kol-reader-ink)] [font-family:var(--kol-font-family-float)]"><Figure src={art} alt="Placeholder artwork" caption="Placeholder artwork" width={360} /></div>
  return (
    <Figure label="Fig. 01" caption="An aspect-locked frame with label and caption." aspect="5/3">
      <img src={art} alt="Placeholder artwork" className="h-full w-full object-cover" />
    </Figure>
  )
}
