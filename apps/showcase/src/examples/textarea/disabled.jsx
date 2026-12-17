import { Textarea } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function TextareaDisabled() {
  return (
    <div className="w-full max-w-sm">
      <Textarea disabled placeholder="Write a note" aria-label="Note" />
    </div>
  )
}
