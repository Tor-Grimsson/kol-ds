// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-12410
// source=packages/component/src/atoms/OriginPicker.jsx
// component=OriginPicker
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('size', { "xs": '', "2xs": ' size="2xs"', "md": ' size="md"' })
const wide = instance.getEnum('wide', { "false": '', "true": ' wide' })
const flow = instance.getEnum('flow', { "none": '', "horizontal": ' flow="horizontal"', "vertical": ' flow="vertical"' })

export default {
  example: figma.code`<OriginPicker${size}${wide}${flow} value={value} onChange={setValue} ariaLabel="Transform origin" />`,
  imports: ["import { OriginPicker } from \"@kolkrabbi/kol-component\""],
  id: 'OriginPicker',
}
