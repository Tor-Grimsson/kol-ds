import { useState } from 'react'
import { RailTweaks } from '@kolkrabbi/kol-component'
import { PHOTOS } from '../../samples/photos.js'

export const title = 'Picture'
export const text = 'The picture over Upload, Library and Remove.'

const SPEC = { Picture: { section: 'Picture', editor: 'picture' } }

export default function Example() {
  const [picture, setPicture] = useState(PHOTOS[0].src)
  const next = () => setPicture(PHOTOS[(PHOTOS.findIndex((p) => p.src === picture) + 1) % PHOTOS.length].src)
  const take = (key, file) => setPicture(file.type.startsWith('video/') ? { src: URL.createObjectURL(file), srcType: 'video' } : URL.createObjectURL(file))
  return (
    <div className="flex w-72 flex-col">
      <RailTweaks spec={SPEC} values={{ Picture: picture }} onChange={(key, value) => setPicture(value)} onUpload={take} onLibrary={next} />
    </div>
  )
}
