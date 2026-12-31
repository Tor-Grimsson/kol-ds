import { LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'A value that is read'
export const text = '`readout` draws the name, the value and, at the end, where it came from.'

const READ = [['Stem', 92, 'from n'], ['x-height', 500, 'from x'], ['Cap height', 700, 'from H'], ['Base', 0, null]]

export default function Example() {
  return (
    <div className="grid w-60 grid-cols-[1fr_auto_auto] gap-x-3 gap-y-1">
      {READ.map(([name, value, from]) => <LabeledControl key={name} readout label={name} hint={from}>{value}</LabeledControl>)}
    </div>
  )
}
