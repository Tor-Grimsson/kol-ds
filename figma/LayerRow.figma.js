// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3131-11509
// source=packages/component/src/molecules/LayerRow.jsx
// component=LayerRow
import figma from 'figma'
const instance = figma.selectedInstance
const selected = instance.getEnum('selected', { "false": "false", "true": "true" })
// the 2026-12-06 set draws the row only (`selected`); the head line (variant="head") has no member
export default {
  example: figma.code`<LayerRow name="Orbit field"${selected === 'true' ? ' selected' : ''} visible={visible} onToggleVisible={toggleVisible} locked={locked} onToggleLock={toggleLock} onClick={select} />`,
  imports: ["import { LayerRow } from \"@kolkrabbi/kol-component\""],
  id: 'LayerRow',
}
