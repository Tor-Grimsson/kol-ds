// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25570
// source=packages/component/src/molecules/CardSection.jsx
// component=CardSection
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getBoolean('show header') ? ` title="${instance.getString('title')}"` : ''
const action = instance.getBoolean('show action') ? ' action={action}' : ''

export default {
  example: figma.code`<CardSection${title}${action}>${instance.getSlot('children')}</CardSection>`,
  imports: ["import { CardSection } from \"@kolkrabbi/kol-component\""],
  id: 'CardSection',
}
