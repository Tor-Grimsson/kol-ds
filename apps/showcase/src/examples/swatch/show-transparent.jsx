import { Swatch } from '@kolkrabbi/kol-component'

export const title = 'No colour'
export const text = 'For a slot with no colour. From 24 up the red line is 2 px.'

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Swatch size={32} showTransparent />
    </div>
  )
}
