import { Histogram } from '@kolkrabbi/kol-dashboards'

export const title = 'The bar you are in'
export const text = 'With `current`, one bar is drawn in the ink and the others stand back.'

const WEEKS = [
  { range: '01 to 07', count: 13 },
  { range: '08 to 14', count: 19 },
  { range: '15 to 21', count: 24 },
  { range: '22 to 28', count: 31 },
]

export default function Example() {
  return <Histogram data={WEEKS} current="22 to 28" />
}
