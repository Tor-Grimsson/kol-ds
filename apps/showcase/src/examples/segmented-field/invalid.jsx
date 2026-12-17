import { SegmentedField } from '@kolkrabbi/kol-component'

export const title = 'Invalid'
export const text = '`invalid` marks a code that was wrong.'

export default function SegmentedFieldInvalid() {
  return <SegmentedField invalid digits groups={[2, 2, 2]} defaultValue="000000" size="lg" aria-label="Pairing code" />
}
