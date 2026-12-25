// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29726
// source=packages/component/src/organisms/SettingsPanel.jsx
// component=LabeledControlSection
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from LabeledControlSectionKolbox.figma.js (its retired set 2323:12332): LabeledControlSection variant="kolbox" (kolbox's RailSection); open=false is the closed section, its rows not rendered. (F4, 2026-11-19)

const instance = figma.selectedInstance
// head (label slot, end slot) over the items slot; rail is the section of a rail. `gap` and `rowGap` are spacing on the instance, not properties.
const variant = instance.getEnum('rail', { "false": '', "true": ' variant="rail"' })
const label = instance.getSlot('label')
// endButton: the head carries its own Button in place of the end slot
const end = instance.getBoolean('endButton') ? ' end={<Button iconOnly="plus" aria-label="Add" />}' : instance.getSlot('end') ? figma.code` end={<>${instance.getSlot('end')}</>}` : ''
const items = instance.getSlot('items')
const fold = instance.getBoolean('collapsible') ? (instance.getBoolean('open') ? ' collapsible' : ' collapsible defaultOpen={false}') : ''

export default {
  example: figma.code`<LabeledControlSection${variant} label={<>${label}</>}${end}${fold}>
  ${items}
</LabeledControlSection>`,
  imports: ["import { LabeledControlSection, Button } from \"@kolkrabbi/kol-component\""],
  id: 'LabeledControlSection',
}
