// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=625-67559
// source=packages/component/src/organisms/SectionHero.jsx
// component=SectionHero
import figma from 'figma'

const instance = figma.selectedInstance
const eyebrow = instance.getString('eyebrow')
const headline = instance.getString('headline')
const body = instance.getString('body')
const actions = instance.getSlot('actions')
// `picture` is not read: the picture is the `media` address
const media = instance.getEnum('media', { "false": '', "true": ' media={media}' })

export default {
  example: figma.code`<SectionHero${media} eyebrow="${eyebrow}" headline="${headline}" body="${body}" actions={<>${actions}</>} />`,
  imports: ["import { SectionHero } from \"@kolkrabbi/kol-component\""],
  id: 'SectionHero',
}
