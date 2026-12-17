import { SegmentedField } from '@kolkrabbi/kol-component'

export const title = 'Four digits'
export const text = 'Set how many boxes with `length`.'

export default function SegmentedFieldFourDigits() {
  return <SegmentedField length={4} digits size="lg" aria-label="PIN" />
}
