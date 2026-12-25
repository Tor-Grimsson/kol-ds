// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-12925
// source=packages/component/src/atoms/Tag.jsx
// component=Tag
import figma from 'figma'

const instance = figma.selectedInstance
// Size and color are set on the instance, which Code Connect cannot read: set `size` and `color` by hand.
const variant = instance.getEnum('variant', { "primary": '', "secondary": ' variant="secondary"', "tertiary": ' variant="tertiary"', "inverse": ' variant="inverse"' })
const label = instance.getString('label').replace(/^#/, '')
const hash = instance.getBoolean('hash') ? '' : ' hash={false}'
const icon = instance.getBoolean('icon') ? ' icon={icon}' : ''
const count = instance.getBoolean('count') ? ` count={${instance.getString('countValue')}}` : ''
const remove = instance.getBoolean('onRemove') ? ' onRemove={remove}' : ''

export default {
  example: figma.code`<Tag${variant}${hash}${icon}${count}${remove}>${label}</Tag>`,
  imports: ["import { Tag } from \"@kolkrabbi/kol-component\""],
  id: 'Tag',
}
