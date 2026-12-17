import { SelectionMeasure } from '@kolkrabbi/kol-shell'

export const title = 'Without a size'
export const text = 'Leave out `width` and `height` for the four small corners of a selected thing.'

export default function SelectionMeasureSelected() {
  return (
    <SelectionMeasure label="Headline">
      <p className="kol-doc-heading px-1">Orbit</p>
    </SelectionMeasure>
  )
}
