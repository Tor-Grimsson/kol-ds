import { SegmentedField } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function SegmentedFieldDisabled() {
  return <SegmentedField disabled digits groups={[3, 3]} defaultValue="204" size="lg" aria-label="Sign-in code" />
}
