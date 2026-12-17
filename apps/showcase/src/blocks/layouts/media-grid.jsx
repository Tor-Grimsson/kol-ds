import { MediaTileGallery } from '@kolkrabbi/kol-component'

export const text = 'A grid of pictures that opens each one full screen, four across on a desk and two on a phone.'

const ITEMS = ['01', '02', '03', '04', '05', '06', '07'].map((n) => ({ url: `/samples/photos/tt-${n}.jpg`, alt: `Photo ${n}`, kind: 'image' }))
  .concat({ url: '/samples/media/softforms-poster.jpg', alt: 'Soft forms', kind: 'image' })

export default function MediaGrid() {
  return (
    <div className="flex flex-col gap-6 p-8">
      <h1 className="kol-ui-title m-0 text-emphasis">Library</h1>
      <MediaTileGallery items={ITEMS} layout="grid" cols={4} />
    </div>
  )
}
