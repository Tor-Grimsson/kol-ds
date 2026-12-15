// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=577-20000
// source=packages/component/src/molecules/Slider.jsx
// component=Slider
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from SliderKolbox.figma.js (its retired set 2323:11968): Slider variant="kolbox"; input=true is readout="input". (F4, 2026-11-19)
// rebuilt 2026-11-07 to the code: nests _Slider base (track + thumb) and Input (the readout); axes from usage —
// variant minimal (default) · float · scrub · panel · dual, readout input (default) · value · none, direction.
// The value is the base's run width, not a property.
const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "minimal": "minimal", "scrub": "scrub", "panel": "panel", "dual": "dual" })
const readout = instance.getEnum('readout', { "input": "input", "value": "value", "none": "none" })
const direction = instance.getEnum('vertical', { "false": "horizontal", "true": "vertical" })
const label = instance.getString('label')
const xv = variant === 'minimal' ? '' : ` variant="${variant}"`
const xr = readout === 'input' || variant === 'panel' || variant === 'dual' || variant === 'scrub' ? '' : ` readout="${readout}"`
const xd = direction === 'vertical' ? ' direction="vertical"' : ''
export default {
  example: variant === 'dual'
    ? figma.code`<Slider variant="dual" label="${label}" value={inPoint} value2={outPoint} onChange={setIn} onChange2={setOut} />`
    : figma.code`<Slider${xv} label="${label}" value={value} onChange={setValue}${xr}${xd} />`,
  imports: ["import { Slider } from \"@kolkrabbi/kol-component\""],
  id: 'Slider',
}
