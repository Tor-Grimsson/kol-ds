import { Button } from '@kolkrabbi/kol-component'

export const title = 'With icon'
export const text = 'Put an icon before or after the label.'

export default function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="md" variant="outline" iconLeft="plus">New file</Button>
      <Button size="md" variant="outline" iconRight="arrow-right">Next</Button>
    </div>
  )
}
