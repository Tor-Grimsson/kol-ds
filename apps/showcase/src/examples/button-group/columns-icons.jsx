import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export const title = 'Columns of icons'
export const text = 'Icon buttons fill their columns, for a playback row.'

const STEPS = [['skip-start', 'First'], ['step-back', 'Back'], ['play', 'Play'], ['step-forward', 'Forward'], ['skip-end', 'Last']]

export default function Example() {
  return (
    <ButtonGroup columns={5} className="max-w-sm">
      {STEPS.map(([icon, label]) => <Button key={icon} size="md" variant="primary" iconOnly={icon} aria-label={label} />)}
    </ButtonGroup>
  )
}
