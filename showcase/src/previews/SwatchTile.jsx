import { SwatchTile } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const sizes = ['tile', 'grid', 48]

export default function SwatchTilePreview({ size = 'tile' }) {
  return (
    <div className="grid grid-cols-4 gap-6">
      <SwatchTile hex="#FFCF33" name="Yellow 300" meta="--kol-color-yellow-300" size={size} anchor />
    </div>
  )
}

export function examples({ size = 'tile' }) {
  return (
    <div className="grid grid-cols-4 gap-6">
      <SwatchTile hex="#AD5038" name="Red 200" size={size} />
      <SwatchTile hex="#222D3D" name="Blue 400" size={size} />
      <SwatchTile hex="#FCFBFB" name="Paper" size={size} />
    </div>
  )
}
