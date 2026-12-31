// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-30036
// source=packages/component/src/molecules/SliderStops.jsx
// component=SliderStops
import figma from 'figma'

const instance = figma.selectedInstance
const resizable = instance.getBoolean('resizable') ? ' resizable' : ''

export default {
  example: figma.code`<SliderStops${resizable} stops={stops} selected={selected} onSelect={setSelected} onChange={setStops} onAdd={add} onRemove={remove} />`,
  imports: ["import { SliderStops } from \"@kolkrabbi/kol-component\""],
  id: 'SliderStops',
}
