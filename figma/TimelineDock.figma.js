// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=372-4065
// source=packages/component/src/organisms/TimelineDock.jsx
// component=TimelineDock
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from TimelineDockKolbox.figma.js (its retired set 2323:13572): TimelineDock variant="kolbox" (kolbox's MotionTimeline): the track rows become `tracks`. (F4, 2026-11-19)

const instance = figma.selectedInstance
const layers = instance.getEnum('layers', { "false": false, "true": true })

export default {
  example: layers
    ? figma.code`<TimelineDock layers tracks={tracks} time={time} duration={duration} playing={playing} onSeek={seek} onPlay={setPlaying} />`
    : figma.code`<TimelineDock tracks={tracks} t={t} onSeek={seek} onChange={setKeys} />`,
  imports: ["import { TimelineDock } from \"@kolkrabbi/kol-component\""],
  id: 'TimelineDock',
}
