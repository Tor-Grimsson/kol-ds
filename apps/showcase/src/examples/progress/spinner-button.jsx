import { Button, Spinner } from '@kolkrabbi/kol-component'

export const title = 'Spinner in a button'
export const text = 'Before the words while it works.'

export default function SpinnerButton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button size="md" disabled><span className="flex items-center gap-2"><Spinner />Loading</span></Button>
      <Button size="md" disabled><span className="flex items-center gap-2"><Spinner />Please wait</span></Button>
    </div>
  )
}
