// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=54-301
// source=packages/component/src/organisms/Rail.jsx
// component=Rail
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from RailKolbox.figma.js (its retired set 2323:12309): Rail variant="kolbox": header, body and footer slots. (F4, 2026-11-19)
/* role sets side, tier, scrim and key; phone is the code's own phone rule (useMediaQuery), never a prop */
const instance = figma.selectedInstance
const role = instance.getEnum('role', { patch: 'patch', page: 'page', settings: 'settings', bottom: 'bottom' })
const docked = instance.getEnum('docked', { "false": '', "true": ' mode="docked"' })

export default {
  example: figma.code`<Rail role="${role}"${docked} open={open} onClose={close} header={<RailHeader title={title} />}>
  <RailSection label="Canvas">
    <RailRow label="Grid"><SettingsSwitch on={grid} onChange={setGrid} /></RailRow>
  </RailSection>
</Rail>`,
  imports: ["import { Rail, RailHeader, RailSection, RailRow, SettingsSwitch } from \"@kolkrabbi/kol-component\""],
  id: 'Rail',
}
