// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=624-39513
// source=packages/component/src/organisms/SectionSplit.jsx
// component=SectionSplit
import figma from 'figma'

const instance = figma.selectedInstance
const eyebrow = instance.getString('eyebrow')
const headline = instance.getString('headline')
const body = instance.getString('body')
const actions = instance.getSlot('actions')
const media = instance.getSlot('media')

export default {
  example: figma.code`<SectionSplit eyebrow="${eyebrow}" headline="${headline}" body="${body}" actions={<>${actions}</>} media={<>${media}</>} />`,
  imports: ["import { SectionSplit } from \"@kolkrabbi/kol-component\""],
  id: 'SectionSplit',
}
