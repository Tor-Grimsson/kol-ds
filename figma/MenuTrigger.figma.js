// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=2909-7875
// source=packages/component/src/molecules/Menu.jsx
// component=MenuTrigger
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`). Code Connect cannot read a mode, so one example serves both themes.

const instance = figma.selectedInstance
const size = instance.getEnum('size', { xs: 'xs', sm: 'sm', md: 'md', lg: 'lg' })
const open = instance.getEnum('open', { "false": false, "true": true })
const iconOnly = instance.getEnum('iconOnly', { "false": false, "true": true })
const leading = instance.getEnum('leading', { "false": false, "true": true })
const icon = instance.getBoolean('icon')
const chevron = instance.getBoolean('chevron')
const label = instance.getString('label')
const xs = size === 'sm' ? '' : ` size="${size}"`
const xo = open ? ' open' : ''
const xl = leading ? figma.code` leading={${instance.getSlot('leading node')}}` : ''
const xi = !leading && icon ? ' icon="folder"' : ''
const xc = chevron ? ' chevron' : ''

export default {
  example: iconOnly
    ? figma.code`<MenuTrigger iconOnly${xs}${xo} aria-label="More" />`
    : figma.code`<MenuTrigger${xs}${xo}${xl}${xi}${xc}>${label}</MenuTrigger>`,
  imports: ["import { MenuTrigger } from \"@kolkrabbi/kol-component\""],
  id: 'MenuTrigger',
}
