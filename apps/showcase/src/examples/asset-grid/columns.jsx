import { useState } from 'react'
import { AssetGrid } from '@kolkrabbi/kol-component'
import { PHOTOS } from '../../samples/photos.js'

export const title = 'Three columns'
export const text = 'Smaller square tiles, three to a row.'

const TILES = PHOTOS.map(({ id, label, src }) => ({ id, label, preview: <img src={src} alt="" /> }))

export default function Example() {
  const [picked, setPicked] = useState('torg-thg-02')
  return <AssetGrid cols={3} value={picked} onPick={(tile) => setPicked(tile.id)} tiles={TILES} className="w-72" />
}
