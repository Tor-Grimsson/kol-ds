import { SegmentedField } from '@kolkrabbi/kol-component'

export const title = 'Separator'
export const text = '`groups` splits the boxes, with a dash between each group.'

export default function SegmentedFieldSeparator() {
  return <SegmentedField groups={[2, 2, 2]} size="lg" aria-label="Pairing code" />
}
