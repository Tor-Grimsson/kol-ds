// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=8-32
// source=packages/component/src/atoms/Button.jsx
// component=Button
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ButtonKolbox.figma.js (its retired set 2323:11133): Button kolbox: the same Button with variant="kolbox"; the role is `tone`, the lit look `pressed`. (F4, 2026-11-19)
// folded 2026-12-06 from ButtonKolboxIconOnly.figma.js (its retired set 2323:11238): kolbox's icon button: Button variant="kolbox" iconOnly; lit and active are `pressed`. (F4, 2026-11-19)

// axes = what the code uses (2026-11-06): role · size · iconOnly · state · round (true/false toggles, 2026-11-12). Color is NOT a property: it is the
// instance's `tone` variable mode (in code `tone="…"` or a `kol-tone-*` wrapper), which Code Connect cannot read.
const instance = figma.selectedInstance
// the set's `variant` (was `role`, 2026-12-06); `field` is the property row's button, tab xs the TabsRow chip's
const role = instance.getEnum('variant', { "default": "default", "nav": "nav", "tab-filled": "tab-filled", "tab": "tab", "field": "field" })
const size = instance.getEnum('size', { "xs": "xs", "sm": "sm", "md": "md", "lg": "lg" })
const content = instance.getEnum('iconOnly', { "false": "text", "true": "icon" })
const state = instance.getEnum('state', { "rest": "rest", "quiet": "quiet", "pressed": "pressed", "disabled": "disabled", "hover": "rest" })
const shape = instance.getEnum('round', { "false": "square", "true": "round" })
// tone (2026-12-06, FigmaLibraryGapsSecondPass item 1): the ground; default leaves it to the wrapper
const tone = instance.getEnum('tone', { "default": "", "ghost": "ghost", "primary": "primary", "outline": "outline" })
// the glyph lives in a nested IconLoader (2026-11-07): read its `glyph` swap; a layer name never follows a swap
// layers keep their component's name (LAW 18, 2026-12-02): the glyphs are found by order — the first IconLoader is the
// leading glyph (icon, iconLeft), the last the trailing one (iconRight, trailing)
const loaders = instance.children.filter((c) => c.type === 'INSTANCE' && c.name === 'IconLoader')
const pick = (layer) => (/^(iconRight|trailing)$/.test(layer) ? loaders[loaders.length - 1] : loaders[0])
const glyphOf = (layer, fallback) => {
  const n = pick(layer)
  const s = n && typeof n.getInstanceSwap === 'function' ? n.getInstanceSwap('glyph') : null
  return (s && typeof s.codeConnectId === 'function' && s.codeConnectId()) || fallback
}
const icon = glyphOf('icon', 'search')
const iconLeftOn = instance.getBoolean('iconLeft')
const left = glyphOf('iconLeft', 'search')
const iconRightOn = instance.getBoolean('iconRight')
const right = glyphOf('iconRight', 'chevron-down')
const v = (role === 'default' ? '' : `variant="${role}" `) + (tone ? `tone="${tone}" ` : '')
const r = shape === 'round' ? ' radius="full"' : ''
const xs = (state === 'pressed' ? ' pressed' : '') + (state === 'disabled' ? ' disabled' : '') + (state === 'quiet' ? ' quiet' : '')
const xl = (iconLeftOn ? ` iconLeft="${left}"` : '') + (iconRightOn ? ` iconRight="${right}"` : '')
export default {
  example: content === 'icon'
    ? figma.code`<Button ${v}size="${size}" iconOnly="${icon}" aria-label="${icon}"${r}${xs} />`
    : figma.code`<Button ${v}size="${size}"${xl}${xs}>${instance.getString('label')}</Button>`,
  imports: ["import { Button } from \"@kolkrabbi/kol-component\""],
  id: 'Button',
}
