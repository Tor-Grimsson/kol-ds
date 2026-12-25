// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-57043
// source=packages/component/src/molecules/PageControls.jsx
// component=PageControls
import figma from 'figma'

const instance = figma.selectedInstance
const count = instance.getString('count')
const jump = instance.getBoolean('showJump') ? ' jump={jump}' : ''
const legend = instance.getBoolean('showLegend') ? ' legend={legend}' : ''

export default {
  example: figma.code`<PageControls toggles={toggles} views={views} count="${count}"${jump}${legend} />`,
  imports: ["import { PageControls } from \"@kolkrabbi/kol-component\""],
  id: 'PageControls',
}
