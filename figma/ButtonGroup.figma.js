// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=21-174
// source=packages/component/src/molecules/ButtonGroup.jsx
// component=ButtonGroup
// layout row · stack hold Buttons (the `buttons` slot); joined is the segmented control (SegmentedToggle is its alias).
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ButtonKolboxJoined.figma.js (its retired set 2323:11434): One cell of ButtonGroup layout="joined" variant="kolbox": an entry of its `options`. (F4, 2026-11-19)

const instance = figma.selectedInstance
const layout = instance.getEnum('layout', { "row": "row", "stack": "stack", "joined": "joined", "wrap": "wrap" })
const variant = instance.getEnum('variant', { "default": "default", "filled": "filled", "tonal": "tonal", "icons": "icons" })
const size = instance.getEnum('size', { "xs": "xs", "sm": "sm", "md": "md", "lg": "lg" })
const iconOnly = instance.getEnum('iconOnly', { "true": true, "false": false })
// the float `count` member left with float (a theme since 2026-12-02); `sunken` is the code's tone="sunken"
const count = false
const sunken = instance.getEnum('sunken', { "false": false, "true": true })

const v = (variant !== 'default' ? ` variant="${variant}"` : '') + (sunken ? ' tone="sunken"' : '')
const sz = size !== 'md' ? ` size="${size}"` : ''
const opts = iconOnly
  ? `options={[{ value: 'play', ariaLabel: 'Play', label: <IconLoader name="play" size={16} /> }, { value: 'pause', ariaLabel: 'Pause', label: <IconLoader name="pause" size={16} /> }]}`
  : count
    ? `options={[{ value: 'open', label: 'Open', count: 5 }, { value: 'done', label: 'Completed' }]}`
    : 'options={options}'

export default {
  example: variant === 'icons'
    ? figma.code`<ButtonGroup layout="joined" variant="icons" options={[{ icon: 'align-left', label: 'Align left' }, …]} value={value} onChange={setValue} />`
    : layout === 'joined'
    ? figma.code`<ButtonGroup layout="joined"${v}${sz} ${opts} value={value} onChange={setValue} />`
    : figma.code`<ButtonGroup layout="${layout}">
  <Button>Cancel</Button>
  <Button tone="inverted">Save</Button>
</ButtonGroup>`,
  imports: ["import { ButtonGroup, Button } from \"@kolkrabbi/kol-component\""],
  id: 'ButtonGroup',
}
