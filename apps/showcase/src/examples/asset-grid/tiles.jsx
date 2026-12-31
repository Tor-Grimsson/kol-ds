import { useState } from 'react'
import { AssetGrid } from '@kolkrabbi/kol-component'
import { PHOTOS } from '../../samples/photos.js'

const TILES = PHOTOS.map(({ id, label, src }) => ({ id, label, preview: <img src={src} alt="" /> }))

export default function Example() {
  const [picked, setPicked] = useState('tt-02')
  return <AssetGrid cols={2} aspect="3/2" value={picked} onPick={(tile) => setPicked(tile.id)} tiles={TILES.slice(0, 4)} className="w-72" />
}
