import { useState } from 'react'
import { Button, Rail, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'Side'
export const text = 'Pass `side` for the edge it enters from. A bottom rail takes `height`.'

export default function RailSide() {
  const [side, setSide] = useState(null)
  return (
    <div className="flex gap-2">
      {['left', 'right', 'bottom'].map((s) => <Button key={s} size="md" variant="secondary" onClick={() => setSide(s)}>{s[0].toUpperCase() + s.slice(1)}</Button>)}
      <Rail side={side ?? 'left'} open={side != null} onClose={() => setSide(null)} variant="app" height={side === 'bottom' ? 280 : undefined} header={<RailHeader title="Layers" />}>
        <p className="kol-ui-body m-0 text-body">This rail entered from the {side}.</p>
      </Rail>
    </div>
  )
}
