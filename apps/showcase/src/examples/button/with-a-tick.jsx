import { Button, copyText } from '@kolkrabbi/kol-component'

export const title = 'With a tick'
export const text = 'With `confirmIcon` the icon turns into a tick for a moment once the press has worked. A press that fails shows no tick.'

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="ghost" size="md" iconOnly="download" confirmIcon="check" aria-label="Download" onClick={() => {}} />
      <Button variant="ghost" size="md" iconOnly="copy" confirmIcon="check" aria-label="Copy to clipboard" onClick={() => copyText('pnpm add @kolkrabbi/kol-component')} />
    </div>
  )
}
