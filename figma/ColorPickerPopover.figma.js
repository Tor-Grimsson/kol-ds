// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=730-40171
// source=packages/component/src/organisms/ColorPickerPopover.jsx
// component=ColorPickerPopover
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ColorPickerPopoverKolbox.figma.js (its retired set 2323:13761): ColorPickerPopover variant="kolbox" (kolbox's PopoverColor). (F4, 2026-11-19)

const instance = figma.selectedInstance
const inline = instance.getEnum('inline', { "true": true, "false": false })
const modes = instance.getBoolean('modes2')
const hexEnd = false // `hexEnd` is not a property of the set
const alpha = instance.getBoolean('alpha')
const xm = modes ? ' modes' : ''
const xa = alpha ? '' : ' alpha={false}'
const xh = hexEnd ? ' hexEnd={lockControl}' : ''

export default {
  example: inline
    ? figma.code`<ColorPickerPopover inline${xm} color={color}${xa}${xh} onChange={setColor} />`
    // the swatch and the 196 popover it opens (PANEL_W 180 + 16); `footer` carries the palette swatches / Theme · None
    : figma.code`<ColorPickerPopover size="sm" color={color}${xa} footer={footer} onChange={setColor} />`,
  imports: ["import { ColorPickerPopover } from \"@kolkrabbi/kol-component\""],
  id: 'ColorPickerPopover',
}
