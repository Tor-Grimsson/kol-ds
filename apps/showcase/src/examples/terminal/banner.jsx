import { Art, Banner, OCTOPUS } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Banner'
export const text = 'Banner draws a word in block letters, in a font of `FONTS`. Art draws text art. Both fit the width they are given.'
export const height = 384

export default function Example() {
  return (
    <div className="kol-terminal" data-variant="inline" data-open="true">
      <div className="kol-terminal-body flex flex-col items-center gap-6">
        <Banner text="KOL" shadow="hatch" stripes="halves" />
        <div className="w-48"><Art text={OCTOPUS} label="an octopus" /></div>
      </div>
    </div>
  )
}
