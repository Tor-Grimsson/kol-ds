import { useState } from 'react'
import { AnimatedTitle, Button } from '@kolkrabbi/kol-component'

export const stage = 'lg'

export default function AnimatedTitlePreview() {
  const [run, setRun] = useState(0)

  return (
    <div className="flex flex-col items-center gap-10 overflow-hidden py-4">
      <AnimatedTitle
        key={run}
        immediate
        title="Words fly in <br /> one <b>by</b> one"
        containerClass="kol-sans-display-02 text-emphasis text-center"
      />
      <Button size="sm" onClick={() => setRun((n) => n + 1)}>Replay</Button>
    </div>
  )
}
