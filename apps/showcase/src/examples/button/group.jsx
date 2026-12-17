import { Link } from 'react-router-dom'
import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'ButtonGroup'
export const text = 'Buttons that belong together stand in a ButtonGroup. It has a page of its own, with the split button.'

export default function ButtonGroupOfButtons() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ButtonGroup>
        <Button size="md" variant="outline" iconOnly="arrow-left" aria-label="Back" />
        <Button size="md" variant="outline">Archive</Button>
        <Button size="md" variant="outline">Report</Button>
      </ButtonGroup>
      <Button size="md" variant="ghost" iconRight="arrow-right" href="/components/button-group" linkComponent={Link}>ButtonGroup</Button>
    </div>
  )
}
