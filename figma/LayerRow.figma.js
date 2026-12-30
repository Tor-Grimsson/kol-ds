// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-19530
// source=packages/component/src/molecules/LayerRow.jsx
// component=LayerRow
import figma from 'figma'

const instance = figma.selectedInstance
const head = instance.getEnum('head', { "false": '', "true": ' variant="head"' })
const selected = instance.getEnum('selected', { "false": '', "true": ' selected' })
const tinted = instance.getEnum('tinted', { "false": '', "true": ' tinted' })
const name = instance.getString('name')
const eye = instance.getBoolean('eye') ? ' visible={visible} onToggleVisible={toggleVisible}' : ''
const lock = instance.getBoolean('lock') ? ' locked={locked} onToggleLock={toggleLock}' : ''

export default {
  example: figma.code`<LayerRow${head}${selected}${tinted} name="${name}"${eye}${lock} onClick={select} />`,
  imports: ["import { LayerRow } from \"@kolkrabbi/kol-component\""],
  id: 'LayerRow',
}
