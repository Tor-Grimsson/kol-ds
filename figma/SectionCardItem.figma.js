// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-57016
// source=packages/component/src/molecules/SectionCardItem.jsx
// component=SectionCardItem
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const title = instance.getString('title')
const description = instance.getString('description')
const icon = glyph('icon glyph', 'type')
const visual = instance.getEnum('visual', { "true": "visual", "false": "text" })
const picture = visual === 'visual' ? figma.code` visual={<>${instance.getSlot('picture')}</>}` : ''

export default {
  example: figma.code`<SectionCardItem title="${title}" icon="${icon}"${picture} description="${description}" href={href} />`,
  imports: ["import { SectionCardItem } from \"@kolkrabbi/kol-component\""],
  id: 'SectionCardItem',
}
