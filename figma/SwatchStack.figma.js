// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-62815
// source=packages/component/src/molecules/SwatchStack.jsx
// component=SwatchStack
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from SwatchStackKolbox.figma.js (its retired set 2323:11641): SwatchStack variant="kolbox"; stroke active is activePaint="stroke". (F4, 2026-11-19)

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "default": '', "compact": ' variant="compact"', "square": ' variant="square"' })
const active = instance.getEnum('stroke active', { "false": '', "true": ' activePaint="stroke"' })
// `children` true is an Eyedropper beside the chips
const children = instance.getEnum('children', { "false": "none", "true": "children" })

export default {
  example: children === 'children'
    ? figma.code`<SwatchStack${variant}${active} fillColor={fill} strokeColor={stroke} onSwap={swap}><Eyedropper sampleColor={fill} onPick={pick} /></SwatchStack>`
    : figma.code`<SwatchStack${variant}${active} fillColor={fill} strokeColor={stroke} onSwap={swap} />`,
  imports: ["import { SwatchStack, Eyedropper } from \"@kolkrabbi/kol-component\""],
  id: 'SwatchStack',
}
