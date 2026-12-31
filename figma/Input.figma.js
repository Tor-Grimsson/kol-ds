// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17801
// source=packages/component/src/atoms/Input.jsx
// component=Input
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from InputKolbox.figma.js (its retired set 2323:11279): Input variant="kolbox": text, number (hug) or color; leading and trailing slots are prefix and suffix. (F4, 2026-11-19)
// folded 2026-12-06 from InputKolboxLg.figma.js (its retired set 2323:12652): the search modal's field (CommandOverlay kolbox): Input variant="kolbox" size="lg". (F4, 2026-11-19)
// folded 2026-12-06 from InputKolboxMd.figma.js (its retired set 2323:11860): kolbox's search field: Input variant="kolbox" size="md" with the search glyph. (F4, 2026-11-19)

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// The other looks are a variable mode on the instance, which Code Connect cannot read: set `variant` by hand.
const bare = instance.getEnum('bare', { "false": '', "true": ' variant="bare"' })
const size = instance.getEnum('size', { "xs": '', "sm": ' size="sm"', "md": ' size="md"', "lg": ' size="lg"' })
const on = (flag, text) => (instance.getBoolean(flag) ? text : '')
const icon = on('iconLeft', ` iconLeft="${glyph('iconLeft glyph', 'search')}"`)
const prefix = on('prefix', ` prefix="${instance.getString('prefix text')}"`)
const suffix = on('suffix', ` suffix="${instance.getString('suffix text')}"`)
const unit = on('unit', ` unit="${instance.getString('unit text')}"`)
const left = instance.getBoolean('show slotLeft') ? figma.code` slotLeft={<>${instance.getSlot('slotLeft')}</>}` : ''
const right = instance.getBoolean('show slotRight') ? figma.code` slotRight={<>${instance.getSlot('slotRight')}</>}` : ''
const rest = on('shortcut', ' shortcut="⌘K"') + on('stepper', ' stepper onCommit={commit}') + on('onClear', ' onClear={clear}') + on('error', ' error={error}')

export default {
  example: figma.code`<Input${bare}${size}${icon}${prefix}${left} value={value} onChange={setValue}${unit}${suffix}${right}${rest} />`,
  imports: ["import { Input } from \"@kolkrabbi/kol-component\""],
  id: 'Input',
}
