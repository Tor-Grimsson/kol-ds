import { Badge } from '@kolkrabbi/kol-component'

export const title = 'Dot'
export const text = 'With `dot` the badge is its color alone, for a row with no room for the label. Give it an `aria-label`.'

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge dot variant="success" aria-label="Published" />
      <Badge dot variant="warning" aria-label="In review" />
      <Badge dot variant="error" aria-label="Failed" />
      <Badge dot color="blue" aria-label="Scheduled" />
    </div>
  )
}
