import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export default function Example() {
  return (
    <ButtonGroup>
      <Button size="md" variant="primary" iconOnly="arrow-left" aria-label="Back" />
      <Button size="md" variant="primary">Archive</Button>
      <Button size="md" variant="primary">Report</Button>
      <Button size="md" variant="inverse" iconLeft="clock">Snooze</Button>
    </ButtonGroup>
  )
}
