// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-49388
// source=packages/shell/src/HubSettingsRail.jsx
// component=HubSettingsRail
import figma from 'figma'

const instance = figma.selectedInstance
const tab = instance.getEnum('shortcuts', { "true": "shortcuts", "false": "settings" })
// `sections` (slot): the app's LabeledControlSection blocks — each row a SettingsRow (LabeledControl inline)

export default {
  example: figma.code`<HubSettingsRail open={open} onClose={close} app={app} sections={sections} shortcuts={shortcuts} tab="${tab}" onTabChange={setTab} onReset={reset} />`,
  imports: ["import { HubSettingsRail } from \"@kolkrabbi/kol-shell\""],
  id: 'HubSettingsRail',
}
