import { ButtonSplit } from '@kolkrabbi/kol-component'

export const title = 'Split button'
export const text = 'A main action with a menu of the others beside it. Press the label for the one people want most; the chevron opens the rest.'

const MORE = [
  { label: 'Export as PNG', onPress: () => {} },
  { label: 'Export as SVG', onPress: () => {} },
  { label: 'Export as PDF', onPress: () => {} },
]

export default function Example() {
  return <ButtonSplit size="md" variant="primary" iconLeft="download" onClick={() => {}} items={MORE}>Export</ButtonSplit>
}
