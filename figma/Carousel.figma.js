// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17390
// source=packages/component/src/molecules/Carousel.jsx
// component=Carousel
import figma from 'figma'

const instance = figma.selectedInstance
const sides = instance.getEnum('sides', { "false": '', "true": ' sides' })
// `nav` is not read: in code it is a function that draws your own arrows, unset for these two
const children = instance.getSlot('children')

export default {
  example: figma.code`<Carousel${sides} slideClassName="w-1/3">${children}</Carousel>`,
  imports: ["import { Carousel } from \"@kolkrabbi/kol-component\""],
  id: 'Carousel',
}
