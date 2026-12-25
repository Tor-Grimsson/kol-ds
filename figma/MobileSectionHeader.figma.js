// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=618-33471
// source=packages/component/src/atoms/MobileSectionHeader.jsx
// component=MobileSectionHeader
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getString('children')
const large = instance.getEnum('large', { "false": '', "true": ' large' })
// `press` is a title that opens its group
const press = instance.getEnum('press', { "false": '', "true": ' onClick={open}' })

export default {
  example: figma.code`<MobileSectionHeader${large}${press}>${children}</MobileSectionHeader>`,
  imports: ["import { MobileSectionHeader } from \"@kolkrabbi/kol-component\""],
  id: 'MobileSectionHeader',
}
