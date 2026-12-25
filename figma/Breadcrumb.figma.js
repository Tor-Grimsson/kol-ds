// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17079
// source=packages/component/src/molecules/Breadcrumb.jsx
// component=Breadcrumb
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('size', { "sm": '', "md": ' size="md"', "lg": ' size="lg"' })
const chevron = instance.getEnum('chevron', { "true": ' chevron', "false": '' })
const max = instance.getBoolean('max') ? ' max={max}' : ''
const one = instance.getString('crumb 1')
const two = instance.getBoolean('showCrumb2') ? `, '${instance.getString('crumb 2')}'` : ''
const three = instance.getString('crumb 3')
const page = instance.getString('page')

export default {
  example: figma.code`<Breadcrumb${size}${chevron}${max} items={['${one}'${two}, '${three}', '${page}']} />`,
  imports: ["import { Breadcrumb } from \"@kolkrabbi/kol-component\""],
  id: 'Breadcrumb',
}
