// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2197
// source=packages/component/src/atoms/Avatar.jsx
// component=Avatar
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('size', { "xs": "xs", "sm": "sm", "md": "md", "lg": "lg", "xl": "xl", "24": "24" })
const face = instance.getBoolean('src') ? ' src={src}' : ` initial="${instance.getString('initial')}"`
const dot = instance.getBoolean('dot') ? ' dot' : ''
const ring = instance.getBoolean('ring') ? ' ring' : ''
const remove = instance.getBoolean('onRemove') ? ' onRemove={remove}' : ''

export default {
  example: figma.code`<Avatar${face} size="${size}"${dot}${ring}${remove} />`,
  imports: ["import { Avatar } from \"@kolkrabbi/kol-component\""],
  id: 'Avatar',
}
