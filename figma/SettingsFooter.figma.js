// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-64103
// source=packages/component/src/organisms/SettingsPanel.jsx
// component=SettingsFooter
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getSlot('children')
const reset = instance.getEnum('reset', { "true": ' onReset={reset}', "false": '' })

export default {
  example: figma.code`<SettingsFooter${reset}>${children}</SettingsFooter>`,
  imports: ["import { SettingsFooter } from \"@kolkrabbi/kol-component\""],
  id: 'SettingsFooter',
}
