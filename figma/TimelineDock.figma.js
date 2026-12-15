// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=705-21931
// source=packages/design-editor/src/editor/params/TimelineDock.jsx
// component=TimelineDock
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from TimelineDockKolbox.figma.js (its retired set 2323:13572): TimelineDock variant="kolbox" (kolbox's MotionTimeline): the track rows become `tracks`. (F4, 2026-11-19)

export default {
  example: figma.code`<TimelineDock />`,
  imports: ["import { TimelineDock } from \"@kolkrabbi/kol-component\""],
  id: 'TimelineDock',
}
