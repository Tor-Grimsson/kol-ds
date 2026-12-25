// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-16045
// source=packages/content/src/prose/StickyNavCard.jsx
// component=StickyNavCard
import figma from 'figma'

const instance = figma.selectedInstance
// collapsed: above the active section; isActive: the section being read
const heading = instance.getString('heading')
const body = instance.getString('body')
const b1 = instance.getString('bullet1')
const b2 = instance.getString('bullet2')
const active = instance.getEnum('isActive', { "true": ' isActive', "false": '' })
const collapsed = instance.getEnum('collapsed', { "true": ' collapsed', "false": '' })

export default {
  example: figma.code`<StickyNavCard heading="${heading}" body="${body}" bullets={["${b1}", "${b2}"]} index={index}${active}${collapsed} onClick={onClick} />`,
  imports: ["import { StickyNavCard } from \"@kolkrabbi/kol-content\""],
  id: 'StickyNavCard',
}
