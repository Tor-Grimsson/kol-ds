import { useState } from 'react'
import { GlyphCell } from '@kolkrabbi/kol-component'
import { GLYPHS, PARAMS } from '../../samples/glyphs.js'

export default function Example() {
  const [picked, setPicked] = useState('H')
  return (
    <div className="grid w-60 grid-cols-4">
      {GLYPHS.map((g) => <GlyphCell key={g.char} tile={g} params={PARAMS} cap={29} name={9} selected={g.char === picked} onClick={() => setPicked(g.char)} className="h-[63px]" />)}
    </div>
  )
}
