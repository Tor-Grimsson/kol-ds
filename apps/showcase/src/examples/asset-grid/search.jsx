import { useState } from 'react'
import { AssetGrid } from '@kolkrabbi/kol-component'
import { PHOTOS } from '../../samples/photos.js'

export const title = 'Search, groups and a split'
export const text = '`search` puts a field over the tiles, a tile\'s `group` a heading over its own, and `before` with `after` in place of `preview` split the picture. In a box with a height the field stays and the tiles scroll.'
export const height = 480

const EFFECTS = [
  ['Gray', 'Color', 'grayscale'], ['Sepia', 'Color', 'sepia'], ['Invert', 'Color', 'invert'], ['Hue shift', 'Color', 'hue-rotate-90'],
  ['Brighten', 'Light', 'brightness-150'], ['Darken', 'Light', 'brightness-50'], ['Contrast', 'Light', 'contrast-200'], ['Fade', 'Light', 'opacity-50'],
  ['Soft blur', 'Blur', 'blur-xs'], ['Blur', 'Blur', 'blur-sm'], ['Gray blur', 'Blur', 'blur-xs grayscale'], ['Vivid blur', 'Blur', 'blur-xs saturate-200'],
]
const TILES = EFFECTS.map(([label, group, filter], i) => {
  const { src } = PHOTOS[i % PHOTOS.length]
  return { id: label, label, group, before: <img src={src} alt="" />, after: <img src={src} alt="" className={filter} /> }
})

export default function Example() {
  const [picked, setPicked] = useState('Sepia')
  return <AssetGrid search cols={2} value={picked} onPick={(tile) => setPicked(tile.id)} tiles={TILES} className="h-96 w-60" />
}
