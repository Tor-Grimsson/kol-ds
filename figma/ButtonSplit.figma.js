// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17159
// source=packages/component/src/molecules/ButtonSplit.jsx
// component=ButtonSplit
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ButtonSplitKolbox.figma.js (its retired set 2323:11840): ButtonSplit variant="kolbox"; iconOnly=false is the name half and the chevron half (the document title). (F4, 2026-11-19)

const instance = figma.selectedInstance
// Size and look are variable modes on the instance, which Code Connect cannot read: set `size` and `variant` by hand.
const rename = instance.getEnum('onRename', { "false": '', "true": ' onRename={rename} renameValue={name}' })

export default {
  example: figma.code`<ButtonSplit${rename} onClick={run} items={items}>Run</ButtonSplit>`,
  imports: ["import { ButtonSplit } from \"@kolkrabbi/kol-component\""],
  id: 'ButtonSplit',
}
