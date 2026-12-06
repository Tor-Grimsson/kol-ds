// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=659-20591
// source=packages/component/src/molecules/QuantityInput.jsx
// component=QuantityInput
import figma from 'figma'
// variant float (the capsule, hugs its value); default with controls chevron, split or field (Button, Input sm with the unit as suffix, Button)
const instance = figma.selectedInstance
// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const variant = "default"
const controls = instance.getEnum('controls', { chevron: 'chevron', split: 'split', field: 'field' })
const size = instance.getEnum('size', { md: 'md' })
const value = instance.getString('value')
const un = instance.getBoolean('unit') ? ` unit="${instance.getString('unitText')}"` : ''
const sz = size !== 'md' ? ` size="${size}"` : ''
export default {
  example: variant === 'float'
    ? figma.code`<QuantityInput variant="float" value={${value}} onChange={setValue}${un}${sz} />`
    : figma.code`<QuantityInput value={${value}} onChange={setValue}${controls !== 'chevron' ? ` controls="${controls}"` : ''}${controls === 'field' ? un : ''} />`,
  imports: ["import { QuantityInput } from \"@kolkrabbi/kol-component\""],
  id: 'QuantityInput',
}
