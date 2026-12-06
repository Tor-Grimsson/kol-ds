// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=2919-8189
// source=packages/shell/src/ToolRail.jsx
// component=ToolRailSlot
import figma from 'figma'

// ToolRailSlot (new with kolbox, ToolRail's member, its DockCell). (F4, 2026-11-19)
const instance = figma.selectedInstance
const glyph = (prop) => {
  const s = instance.getInstanceSwap(prop)
  return s && s.type === 'INSTANCE' ? s.getPropertyValue('name') : undefined
}
const icon = glyph('icon glyph')
const state = instance.getEnum('state', { rest: '', hover: '', lit: ' lit', active: ' active', disabled: ' disabled' })
const action = instance.getEnum('action', { "false": '', "true": ' variant="action"' })
const filled = instance.getEnum('filled', { "false": '', "true": ' filled' })
const join = instance.getEnum('join', { none: '', left: ' join="left"', right: ' join="right"' })
const example = figma.code`<ToolRailSlot icon="${icon}" label="${icon}"${action}${filled}${join}${state} />`

export default {
  example,
  imports: ["import { ToolRailSlot } from \"@kolkrabbi/kol-shell\""],
  id: 'ToolRailSlot',
  metadata: { nestable: true },
}
