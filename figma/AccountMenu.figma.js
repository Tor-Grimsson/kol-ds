// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=2910-7878
// source=packages/component/src/molecules/AccountMenu.jsx
// component=AccountMenu
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// renamed 2026-12-06 from AccountMenuKolbox.figma.js (its retired set 2323:12874): AccountMenu variant="kolbox" (kolbox's AccountChip, the trigger). (F4, 2026-11-19)

const instance = figma.selectedInstance
const compact = instance.getEnum('compact', { "false": false, "true": true })
const showName = instance.getEnum('showName', { "false": false, "true": true })
const name = instance.getString('name')
export default {
  example: figma.code`<AccountMenu name="${name}" initial={account.name[0]}${compact ? ' compact' : ''}${showName ? ' showName' : ''} items={items} />`,
  imports: ["import { AccountMenu } from \"@kolkrabbi/kol-component\""],
  id: 'AccountMenu',
}
