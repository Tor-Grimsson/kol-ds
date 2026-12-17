import { Button, Spinner } from '@kolkrabbi/kol-component'

export const title = 'Spinner'
export const text = '`loading` shows the Spinner in place of the label, keeps the width and takes no press. Or put a Spinner in `iconLeft` and turn the button off until it is done.'

export default function ButtonSpinner() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="md" variant="outline" loading>Uploading</Button>
      <Button size="md" variant="outline" iconLeft={<Spinner />} disabled>Saving</Button>
    </div>
  )
}
