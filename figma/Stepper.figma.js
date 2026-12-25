// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=248-12360
// source=packages/component/src/molecules/Stepper.jsx
// component=Stepper
import figma from 'figma'

// the master has no properties: size is a variable mode on the instance, so set `size` by hand

export default {
  example: figma.code`<Stepper value={value} onChange={setValue} min={min} max={max} />`,
  imports: ["import { Stepper } from \"@kolkrabbi/kol-component\""],
  id: 'Stepper',
}
