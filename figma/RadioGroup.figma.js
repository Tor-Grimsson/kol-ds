// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25535
// source=packages/component/src/molecules/RadioGroup.jsx
// component=RadioGroup
import figma from 'figma'

// `items` is not read: a slot, the `options` list in code

export default {
  example: figma.code`<RadioGroup aria-label="Billing" options={options} value={value} onChange={setValue} />`,
  imports: ["import { RadioGroup } from \"@kolkrabbi/kol-component\""],
  id: 'RadioGroup',
}
