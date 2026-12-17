import { SegmentedField } from '@kolkrabbi/kol-component'

export const title = 'Digits only'
export const text = 'With `digits`, a letter is not taken and a pasted code keeps only its numbers.'

export default function SegmentedFieldDigits() {
  return <SegmentedField digits size="lg" aria-label="Sign-in code" />
}
