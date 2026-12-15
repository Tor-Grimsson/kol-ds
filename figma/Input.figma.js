// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=9-20
// source=packages/component/src/atoms/Input.jsx
// component=Input
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from InputKolbox.figma.js (its retired set 2323:11279): Input variant="kolbox": text, number (hug) or color; leading and trailing slots are prefix and suffix. (F4, 2026-11-19)
// folded 2026-12-06 from InputKolboxLg.figma.js (its retired set 2323:12652): the search modal's field (CommandOverlay kolbox): Input variant="kolbox" size="lg". (F4, 2026-11-19)
// folded 2026-12-06 from InputKolboxMd.figma.js (its retired set 2323:11860): kolbox's search field: Input variant="kolbox" size="md" with the search glyph. (F4, 2026-11-19)

const instance = figma.selectedInstance
// variant default · property × size xs · sm · md (2026-11-07, the values the code uses). Color is the instance's `tone` mode
// (filled = primary, outline = outline — the code's tone aliases), which Code Connect cannot read.
const variant = instance.getEnum('variant', { "default": "default", "property": "property", "outline": "outline", "filled": "filled", "bare": "bare" })
const size = instance.getEnum('size', { "xs": "xs", "sm": "sm", "md": "md", "lg": "lg" })
const sz = size === 'md' ? '' : ` size="${size}"`
const dis = instance.getEnum('disabled', { "false": "", "true": " disabled" })
// W9 2026-11-12: the frame is the field; `leading` and `trailing` are SLOTS (icon or prefix · suffix, clear, unit)
const leading = instance.getSlot('leading')
const trailing = instance.getSlot('trailing')
const lead = leading ? figma.code` slotLeft={<>${leading}</>}` : ''
const aff = leading ? figma.code` affordance={<>${leading}</>}` : ''
const trail = trailing ? figma.code` slotRight={<>${trailing}</>}` : ''
export default {
  example: variant === 'property'
    ? figma.code`<Input variant="property"${sz}${aff} value={value} onChange={setValue}${trail}${dis} />`
    : figma.code`<Input${sz} value={value} onChange={setValue} placeholder="Search"${lead}${trail}${dis} />`,
  imports: ["import { Input } from \"@kolkrabbi/kol-component\""],
  id: 'Input',
}
