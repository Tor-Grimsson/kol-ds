// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17118
// source=packages/component/src/molecules/ButtonGroup.jsx
// component=ButtonGroup
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ButtonKolboxJoined.figma.js (its retired set 2323:11434): One cell of ButtonGroup layout="joined" variant="kolbox": an entry of its `options`. (F4, 2026-11-19)

const instance = figma.selectedInstance
const icons = instance.getEnum('icons', { "false": false, "true": true })
const stack = instance.getEnum('stack', { "false": '', "true": ' direction="stack"' })
const wrap = instance.getEnum('wrap', { "false": '', "true": ' wrap' })
const columns = instance.getEnum('columns', { "false": '', "true": ' columns={columns}' })
const title = instance.getBoolean('showTitle') ? ` title="${instance.getString('title')}"` : ''
const children = instance.getSlot('children')

export default {
  example: icons
    ? figma.code`<ButtonGroup variant="icons" options={[{ icon: 'align-left', ariaLabel: 'Align left', onPress }]} />`
    : figma.code`<ButtonGroup${stack}${wrap}${columns}${title}>${children}</ButtonGroup>`,
  imports: ["import { ButtonGroup } from \"@kolkrabbi/kol-component\""],
  id: 'ButtonGroup',
}
