// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8262
// source=packages/component/src/atoms/A4Page.jsx
// component=A4Page
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getSlot('children')

export default {
  example: figma.code`<A4Page label="First page">${children}</A4Page>`,
  imports: ["import { A4Page } from \"@kolkrabbi/kol-component\""],
  id: 'A4Page',
}
