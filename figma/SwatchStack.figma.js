// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=699-26746
// source=packages/component/src/molecules/SwatchControls.jsx
// component=SwatchStack
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from SwatchStackKolbox.figma.js (its retired set 2323:11641): SwatchStack variant="kolbox"; stroke active is activePaint="stroke". (F4, 2026-11-19)

export default {
  example: figma.code`<SwatchStack fill={fill} stroke={stroke} />`,
  imports: ["import { SwatchStack } from \"@kolkrabbi/kol-component\""],
  id: 'SwatchStack',
}
