import { useState } from 'react'
import { ColorLabel, HomeRail, Rating, RatingFlag, useRatingKeys } from '@kolkrabbi/kol-component'
import { BrowserTopBar, ChassisHome } from '@kolkrabbi/kol-shell'

export const title = 'Photos'
export const text = '`fit="contain"` shows the whole picture and `coverRatio="1 / 1"` gives flat and upright ones the same square. A card\'s `foot` is a row of controls: a press on one does not select or open the card. The foot is not drawn in the list.'
export const height = 640
export const fill = true

const photo = (id, name, file, marks) => ({ id, name, src: `/samples/photos/${file}.jpg`, modified: Date.now() - 7200000, rating: 0, flag: null, label: null, ...marks })
const PHOTOS = [
  photo('harbour', 'Harbour', 'tt-01', { rating: 4, flag: 'pick', label: 'green' }),
  photo('ridge', 'Ridge', 'tt-02', { flat: true, rating: 2 }),
  photo('shore', 'Shore', 'tt-04'),
  photo('quay', 'Quay', 'tt-05', { flat: true, flag: 'reject', label: 'red' }),
]
const cover = (p) => (p.flat ? { media: <img src={p.src} alt="" draggable={false} className="aspect-3/2 w-full object-cover" /> } : { thumb: p.src })

export default function Example() {
  const [photos, setPhotos] = useState(PHOTOS)
  const [selected, setSelected] = useState(new Set())
  const mark = (ids, change) => setPhotos((all) => all.map((p) => (ids.has(p.id) ? { ...p, ...change } : p)))
  const one = (p, change) => mark(new Set([p.id]), change)
  const keys = useRatingKeys({
    onRating: (rating) => mark(selected, { rating }), onFlag: (flag) => mark(selected, { flag }), onLabel: (label) => mark(selected, { label }),
    enabled: selected.size > 0,
  })
  const cards = photos.map((p) => ({
    id: p.id, name: p.name, icon: 'image', modified: p.modified, ...cover(p),
    foot: (
      <>
        <Rating quiet value={p.rating} onChange={(rating) => one(p, { rating })} />
        <span className="flex items-center">
          <ColorLabel quiet value={p.label} onChange={(label) => one(p, { label })} />
          <RatingFlag quiet value={p.flag} onChange={(flag) => one(p, { flag })} />
        </span>
      </>
    ),
  }))
  return (
    <div className="h-[638px] w-full min-w-6xl mobile:min-w-0" {...keys}>
      <ChassisHome view="grid" viewKey="example-photos" fit="contain" coverRatio="1 / 1" cards={cards} cardProps={{ onOpen: () => {} }}
        selected={selected} onSelect={setSelected}
        sidebar={<HomeRail title="Photos" items={[{ id: 'all', icon: 'image', label: 'All photos', selected: true }]} account={{ name: 'Ada Berg', initial: 'A' }} />}
        topBar={<BrowserTopBar crumbs={['All photos']} />} />
    </div>
  )
}
