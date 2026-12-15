// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3060-51320
// source=packages/component/src/molecules/FieldPair.jsx
// component=FieldPair
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from FieldPairKolbox.figma.js (its retired set 2323:12195): FieldPair variant="kolbox" (kolbox's PropertyRow). (F4, 2026-11-19)
const instance = figma.selectedInstance
// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const variant = "default"
export default {
  example: variant === 'float'
    ? figma.code`<FieldPair variant="float" size="sm" fields={[{ prefix: 'X', value: x, onChange: setX }, { prefix: 'Y', value: y, onChange: setY }]} />`
    : figma.code`<FieldPair fields={[{ prefix: 'X', value: x, onChange: setX }, { prefix: 'Y', value: y, onChange: setY }]} />`,
  imports: ["import { FieldPair } from \"@kolkrabbi/kol-component\""],
  id: 'FieldPair',
}
