import { useState } from 'react'
import { EmblaNav } from '@kolkrabbi/kol-component'

export default function EmblaNavPreview() {
  const [i, setI] = useState(1)
  return (
    <div className="flex items-center gap-6">
      <span className="kol-mono-14 text-meta">{i} / 5</span>
      <EmblaNav placement="inline" onPrev={() => setI((n) => n - 1)} onNext={() => setI((n) => n + 1)} canPrev={i > 1} canNext={i < 5} />
    </div>
  )
}
