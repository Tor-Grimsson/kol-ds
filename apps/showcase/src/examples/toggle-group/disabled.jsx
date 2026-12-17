import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

const RANGES = ['Day', 'Week', 'Month'].map((label) => ({ value: label, label }))

export default function ToggleGroupDisabled() {
  return <ToggleGroup size="md" disabled ariaLabel="Range" options={RANGES} value="Day" />
}
