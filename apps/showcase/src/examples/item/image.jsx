import { Item } from '@kolkrabbi/kol-component'

export const title = 'Picture'

const PRINTS = [
  { title: 'Harbour at dawn', size: '40 by 50', img: 'tt-02' },
  { title: 'Fog over the bay', size: '30 by 40', img: 'tt-04' },
  { title: 'Night ferry', size: '50 by 70', img: 'tt-07' },
]

export default function ItemImage() {
  return (
    <div className="flex w-full max-w-md flex-col gap-1">
      {PRINTS.map((p) => (
        <Item key={p.img} href="#" title={p.title} description={p.size}
          media={<img src={`/samples/photos/${p.img}.jpg`} alt="" className="size-10 shrink-0 rounded-[var(--kol-radius-4)] object-cover" />}
          actions={<span className="kol-field-description tabular-nums">2 left</span>} />
      ))}
    </div>
  )
}
