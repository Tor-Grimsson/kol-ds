import { Button } from '@kolkrabbi/kol-component'

export const title = 'Icon'
export const text = 'One icon button: `iconOnly`, at the height of its size. Give it an `aria-label`.'

export default function ButtonIcon() {
  return (
    <Button size="md" variant="outline" iconOnly="trash" aria-label="Delete" />
  )
}
