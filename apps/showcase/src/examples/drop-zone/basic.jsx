import { useState } from 'react'
import { DropZone } from '@kolkrabbi/kol-component'
import { PHOTOS } from '../../samples/photos.js'

export const height = 384

export default function Example() {
  const [names, setNames] = useState([])
  return (
    <DropZone label="Drop to import" className="w-full max-w-lg" onDrop={(data) => setNames([...data.files].map((f) => f.name))}>
      <div className="flex flex-col gap-3 rounded-(--kol-radius-8) bg-ui-field p-3">
        <div className="grid grid-cols-3 gap-2">
          {PHOTOS.map((p) => <img key={p.id} src={p.src} alt={p.label} draggable={false} className="aspect-4/3 w-full rounded-(--kol-radius-4) object-cover" />)}
        </div>
        <span className="kol-ui-help truncate text-oq-64">{names.length ? names.join(', ') : 'Hold a file from your computer over the photos.'}</span>
      </div>
    </DropZone>
  )
}
