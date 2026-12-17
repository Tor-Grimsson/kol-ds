import { useState } from 'react'
import { ErrorBoundary, Button } from '@kolkrabbi/kol-component'

function Bomb() {
  const [armed, setArmed] = useState(false)
  if (armed) throw new Error('Preview crash: the bomb went off')
  return (
    <Button variant="secondary" onClick={() => setArmed(true)}>
      Throw an error
    </Button>
  )
}

export const stage = 'full'

export default function ErrorBoundaryPreview() {
  return (
    <ErrorBoundary homeHref="#">
      <div className="min-h-[240px] flex items-center justify-center">
        <Bomb />
      </div>
    </ErrorBoundary>
  )
}
