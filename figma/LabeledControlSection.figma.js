// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=1417-14004
// source=packages/component/src/organisms/SettingsPanel.jsx
// component=LabeledControlSection
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from LabeledControlSectionKolbox.figma.js (its retired set 2323:12332): LabeledControlSection variant="kolbox" (kolbox's RailSection); open=false is the closed section, its rows not rendered. (F4, 2026-11-19)
// head (label slot · end slot) over the items slot; variant default · float · settings (plan-2026-11-12-float-rails-figma W10.2, W13.1).
// gap / rowGap are spacing overrides on the instance, not properties.
const instance = figma.selectedInstance
// rail (2026-12-06, FigmaLibraryGapsSecondPass item 10): LabeledControlSectionRail, variant="rail" (kolbox's RailSection)
const rail = instance.getEnum('rail', { "false": false, "true": true })
const variant = rail ? ' variant="rail"' : instance.getEnum('settings', { "false": "", "true": ' variant="settings"' })
const divided = instance.getEnum('divided', { "false": false, "true": true })
const label = instance.getSlot('label')
// endButton (2026-12-06, FigmaLibraryGapsThirdPass item 2): rail heads carry the end Button built in (md iconOnly, 24, ink on-primary), as SettingsPanel's preview
const endButton = rail && instance.getBoolean('endButton')
const end = endButton ? '<Button iconOnly="plus" aria-label="Add" />' : instance.getSlot('end')
const items = instance.getSlot('items')
// collapsible: the 12 chevron at the head's right end (W10.2); open=false hides the items
const collapsible = instance.getBoolean('collapsible')
const open = instance.getEnum('open', { "true": true })
const col = collapsible ? (open ? ' collapsible' : ' collapsible defaultOpen={false}') : ''

export default {
  example: figma.code`<LabeledControlSection${variant} label={${label}} end={${end}}${divided ? ' divided' : ''}${col}>
  ${items}
</LabeledControlSection>`,
  imports: ["import { LabeledControlSection, Button } from \"@kolkrabbi/kol-component\""],
  id: 'LabeledControlSection',
}
