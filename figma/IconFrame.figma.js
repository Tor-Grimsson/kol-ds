// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=78-166
// source=packages/component/src/atoms/IconFrame.jsx
// component=IconFrame
import figma from 'figma'

const instance = figma.selectedInstance
const role = instance.getEnum('variant', { "secondary": "secondary", "nav": "nav", "primary": "primary", "ghost": "ghost" })
const size = instance.getEnum('size', { "3xs": "3xs", "sm": "sm", "md": "md", "lg": "lg" })
const shape = instance.getEnum('round', { "false": "square", "true": "round" })
const xv = role === 'secondary' ? '' : ` variant="${role}"`
const xs = size === 'md' ? '' : ` size="${size}"`
const xr = shape === 'round' ? ' radius="full"' : ''

export default {
  example: figma.code`<IconFrame name="search"${xv}${xs}${xr} />`,
  imports: ["import { IconFrame } from \"@kolkrabbi/kol-component\""],
  id: 'IconFrame',
}
