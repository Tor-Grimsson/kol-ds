// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25544
// source=packages/component/src/molecules/Toast.jsx
// component=Toast
import figma from 'figma'

// Toast (new with kolbox). (F4, 2026-11-19)
const instance = figma.selectedInstance
const message = instance.getString('message')
const example = figma.code`<Toast message="${message}" />`

export default {
  example,
  imports: ["import { Toast } from \"@kolkrabbi/kol-component\""],
  id: 'Toast',
  metadata: { nestable: true },
}
