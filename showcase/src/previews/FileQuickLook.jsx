import { useState } from 'react'
import { Button, FileQuickLook } from '@kolkrabbi/kol-component'
import { LIBRARY_FILES } from 'layouts-fixture/library'

export const stage = 'md'

export default function FileQuickLookPreview() {
  const [index, setIndex] = useState(null)
  return (
    <div className="flex flex-wrap gap-2">
      <FileQuickLook files={LIBRARY_FILES} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
      {LIBRARY_FILES.map((f, i) => <Button key={f.key} variant="secondary" size="xs" onClick={() => setIndex(i)}>{f.name}</Button>)}
    </div>
  )
}
