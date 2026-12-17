import { Button } from '@kolkrabbi/kol-component'

export const title = 'Rounded'
export const text = '`radius="full"` makes it round.'

export default function ButtonRounded() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="md" variant="outline" radius="full">Button</Button>
      <Button size="md" variant="outline" radius="full" iconOnly="arrow-up" aria-label="Send" />
    </div>
  )
}
