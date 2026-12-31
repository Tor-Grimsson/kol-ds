import { Badge } from '@kolkrabbi/kol-component'

export const title = 'Icon alone'
export const text = 'Pass an icon name with `iconOnly` for a small square with no label. Give it an `aria-label`.'

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge size="sm" variant="success" iconOnly="plus" aria-label="Won" />
      <Badge size="sm" variant="secondary" iconOnly="equal" aria-label="Drawn" />
      <Badge size="sm" variant="error" iconOnly="minus" aria-label="Lost" />
    </div>
  )
}
