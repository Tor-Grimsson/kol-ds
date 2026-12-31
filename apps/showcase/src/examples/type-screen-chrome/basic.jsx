import { useState } from 'react'
import { EditBar, GlyphArt, TypeScreenChrome } from '@kolkrabbi/kol-component'
import { GLYPHS, PARAMS, TILES } from '../../samples/glyphs.js'

export const height = 480
export const fill = true

export default function Example() {
  const [live, setLive] = useState('H')
  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')
  return (
    <div className="h-[478px] w-full [--kol-kolbox-rail-left-w:220px] [--kol-kolbox-rail-right-w:220px]">
      <TypeScreenChrome projectName="Rot Mono" place="Fonts" tabs={[{ value: 'font', label: 'Font' }, { value: live, label: live }]} tab={live} onTab={() => {}}
        leftBar={<EditBar list={GLYPHS} tiles={TILES} params={PARAMS} view={view} onView={setView} search={search} onSearch={setSearch} live={live} onPress={setLive} />}>
        <div className="flex h-full items-center justify-center"><GlyphArt d={TILES[live].d} advance={TILES[live].advance} params={PARAMS} cap={140} /></div>
      </TypeScreenChrome>
    </div>
  )
}
