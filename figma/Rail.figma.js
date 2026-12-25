// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29123
// source=packages/component/src/organisms/Rail.jsx
// component=Rail
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from RailKolbox.figma.js (its retired set 2323:12309): Rail variant="kolbox": header, body and footer slots. (F4, 2026-11-19)

const instance = figma.selectedInstance
const docked = instance.getEnum('docked', { "false": '', "true": ' mode="docked"' })
const collapsed = instance.getEnum('collapsed', { "false": '', "true": ' collapsed' })
const grabber = instance.getEnum('grabber', { "false": '', "true": ' grabber' })
const nav = instance.getEnum('showNav', { "false": false, "true": true }) ? figma.code` nav={<>${instance.getSlot('nav')}</>}` : ''
const footer = instance.getBoolean('showFooter') ? figma.code` footer={<>${instance.getSlot('footer')}</>}` : ''
const header = instance.getSlot('header')
const children = instance.getSlot('children')

export default {
  example: figma.code`<Rail${docked}${collapsed}${grabber} open={open} onClose={close}${nav} header={<>${header}</>}${footer}>
  ${children}
</Rail>`,
  imports: ["import { Rail } from \"@kolkrabbi/kol-component\""],
  id: 'Rail',
}
