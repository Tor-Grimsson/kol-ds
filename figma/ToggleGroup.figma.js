// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-19403
// source=packages/component/src/molecules/ToggleGroup.jsx
// component=ToggleGroup
import figma from 'figma'

const instance = figma.selectedInstance
// `options` is not read: a slot of Toggles, the `options` list in code
const joined = instance.getEnum('joined', { "false": '', "true": ' variant="joined"' })
const variant = instance.getEnum('segmented', { "false": '', "true": ' variant="segmented"' }) || joined
const vertical = instance.getEnum('vertical', { "false": '', "true": ' vertical' })

export default {
  example: figma.code`<ToggleGroup${variant}${vertical} ariaLabel="Aspect" options={options} value={value} onChange={setValue} />`,
  imports: ["import { ToggleGroup } from \"@kolkrabbi/kol-component\""],
  id: 'ToggleGroup',
}
