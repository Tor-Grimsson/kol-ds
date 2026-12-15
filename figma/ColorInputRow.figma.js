// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3097-11114
// source=packages/component/src/molecules/ColorInputRow.jsx
// component=ColorInputRow
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ColorInputRowKolbox.figma.js (its retired set 2323:12218): ColorInputRow variant="kolbox" (kolbox's FillRow); hidden is the dimmed, eye-off row. (F4, 2026-11-19)

// actions (2026-12-06, FigmaLibraryGapsSecondPass item 12): the rail row's trailing buttons, FieldPair's slot row
const instance = figma.selectedInstance
const actions = instance.getBoolean('showActions') ? instance.getSlot('actions') : null

export default {
  example: actions
    ? figma.code`<ColorInputRow hideLabel label="Colour" value={hex} onChange={setHex} actions={${actions}} />`
    : figma.code`<ColorInputRow hideLabel label="Colour" value={hex} onChange={setHex} />`,
  imports: ["import { ColorInputRow } from \"@kolkrabbi/kol-component\""],
  id: 'ColorInputRow',
}
