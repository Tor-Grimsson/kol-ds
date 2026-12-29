import { useState } from 'react'
import { AppLanding } from '@kolkrabbi/kol-shell'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const title = 'Window (A)'
export const text = 'The piece fills the screen, and the words are one strip along the foot.'
export const fill = true
export const height = 480

function Piece() {
  const [at, setAt] = useState([50, 50])
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    setAt([((e.clientX - box.left) / box.width) * 100, ((e.clientY - box.top) / box.height) * 100])
  }
  return (
    <div className="h-full w-full touch-none text-accent-primary" onPointerMove={move} onPointerDown={move}
      style={{ background: `repeating-radial-gradient(circle at ${at[0]}% ${at[1]}%, currentColor 0 1px, transparent 1px 24px)` }} />
  )
}

export default function Example() {
  return (
    <div className="h-[480px] w-full overflow-hidden" style={{ '--kol-landing-h': '800px' }}>
      <div className="[zoom:0.6]">
        <AppLanding variant="window" name="Harbour" mark={<IconLoader name="wave" size={32} />}
          title="Maps of the coast, drawn from the tide." lede="A map for every harbour, a table for every day, and the wind over both."
          note="The demo opens with four harbours."
          headerAction={{ label: 'Sign in', onClick: () => {} }} actions={[{ label: 'Try the demo', primary: true, onClick: () => {} }]}
          stage={<Piece />} />
      </div>
    </div>
  )
}
