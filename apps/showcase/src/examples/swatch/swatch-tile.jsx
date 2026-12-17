import { SwatchTile } from '@kolkrabbi/kol-component'

export const title = 'SwatchTile'
export const text = 'A swatch with its name and value under it.'

export default function SwatchSwatchTile() {
  return (
    <div className="grid w-full grid-cols-3 gap-4">
      <SwatchTile hex="#121215" name="Ink" height={64} />
      <SwatchTile hex="#AD5038" name="Clay" height={64} anchor />
      <SwatchTile hex="#F4F1EA" name="Paper" height={64} />
    </div>
  )
}
