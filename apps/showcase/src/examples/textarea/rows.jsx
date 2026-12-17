import { Textarea } from '@kolkrabbi/kol-component'

export const title = 'Rows'
export const text = '`rows` sets how many lines it shows before it is pulled taller.'

export default function TextareaRows() {
  return (
    <div className="w-full max-w-sm">
      <Textarea rows={6} placeholder="Paste the whole text here" aria-label="Text" />
    </div>
  )
}
