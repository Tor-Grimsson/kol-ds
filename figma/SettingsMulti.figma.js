// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=625-71085
// source=packages/component/src/organisms/SettingsPanel.jsx
// component=SettingsMulti
import figma from 'figma'

const instance = figma.selectedInstance
const chips = instance.getEnum('chips', { "false": "dropdown", "true": "chips" })

export default {
  example: chips === 'chips'
    ? figma.code`<SettingsMulti variant="chips" options={options} selected={selected} onToggle={onToggle} allChip onAll={onAll} />`
    : figma.code`<SettingsMulti noun="sites" options={options} selected={selected} onToggle={onToggle} />`,
  imports: ["import { SettingsMulti } from \"@kolkrabbi/kol-component\""],
  id: 'SettingsMulti',
}
