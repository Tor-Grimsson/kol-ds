// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17039
// source=packages/component/src/molecules/Accordion.jsx
// component=AccordionPanel
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const open = instance.getEnum('open', { true: true, false: false })

export default {
  example: figma.code`<AccordionPanel title="${title}" defaultOpen={${open}}>…</AccordionPanel>`,
  imports: ["import { AccordionPanel } from \"@kolkrabbi/kol-component\""],
  id: 'AccordionPanel',
}
