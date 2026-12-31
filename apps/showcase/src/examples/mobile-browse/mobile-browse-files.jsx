import { useState } from 'react'
import { MobileBrowse } from '@kolkrabbi/kol-shell'

export const title = 'Browse, a bucket\'s files'
export const text = 'The app\'s name, the bucket and Settings in one row, the search under it, then the list\'s own row with its dots at the right.'
export const fill = true
export const height = 844

const PHOTOS = ['tt-01', 'tt-02', 'tt-03', 'tt-04', 'tt-05', 'tt-06', 'tt-07']

export default function Example() {
  const [bucket, setBucket] = useState('photos')
  const [query, setQuery] = useState('')
  const [columns, setColumns] = useState(2)
  const shown = PHOTOS.filter((p) => p.includes(query.toLowerCase()))
  return (
    <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden bg-surface-primary [contain:paint]" data-mobile-frame>
      <MobileBrowse title="Media" pick={{ name: 'Buckets', value: bucket, onChange: setBucket, options: [{ value: 'photos', label: 'photos', icon: 'database' }, { value: 'website', label: 'website', icon: 'database' }] }} onSettings={() => {}}
        search={{ value: query, onChange: (e) => setQuery(e.target.value), placeholder: 'Search' }}
        list={{ title: 'Buckets', onBack: () => {}, menu: [[{ label: 'Two in a row', checked: columns === 2, run: () => setColumns(2) }, { label: 'Three in a row', checked: columns === 3, run: () => setColumns(3) }], [{ label: 'Upload', icon: 'upload', run: () => {} }]] }}>
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {shown.map((p) => (
            <figure key={p} className="m-0 min-w-0">
              <img src={`/samples/photos/${p}.jpg`} alt="" className="aspect-square w-full rounded-(--kol-radius-8) object-cover" />
              <figcaption className="mt-2 truncate text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh)">{p}.jpg</figcaption>
            </figure>
          ))}
        </div>
      </MobileBrowse>
    </div>
  )
}
