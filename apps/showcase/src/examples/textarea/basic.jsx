import { useState } from 'react'
import { Textarea } from '@kolkrabbi/kol-component'

export default function TextareaBasic() {
  const [note, setNote] = useState('')
  return (
    <div className="w-full max-w-sm">
      <Textarea placeholder="Write a note" aria-label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
    </div>
  )
}
