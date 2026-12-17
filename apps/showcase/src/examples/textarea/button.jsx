import { useState } from 'react'
import { Button, Textarea } from '@kolkrabbi/kol-component'

export const title = 'Button'

export default function TextareaButton() {
  const [text, setText] = useState('')
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Textarea placeholder="Leave a comment" aria-label="Comment" value={text} onChange={(e) => setText(e.target.value)} />
      <Button size="md" variant="secondary" disabled={!text.trim()}>Send</Button>
    </div>
  )
}
