import { Slider } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function SliderDisabled() {
  return <Slider className="w-72" label="Opacity" disabled value={40} />
}
