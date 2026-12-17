import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export default function ButtonGroupBasic() {
  return (
    <ButtonGroup>
      <Button size="md" variant="secondary" iconOnly="arrow-left" aria-label="Back" />
      <Button size="md" variant="secondary">Archive</Button>
      <Button size="md" variant="secondary">Report</Button>
      <Button size="md" variant="primary" iconLeft="clock">Snooze</Button>
    </ButtonGroup>
  )
}
