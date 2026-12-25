// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18504
// source=packages/component/src/molecules/PlaybackBar.jsx
// component=PlaybackBar
import figma from 'figma'

const instance = figma.selectedInstance
// `time` is not read: the clock written from `time`
// `rate` is not read: written from `rate`
// `showRate` is not read: there when `rate` is not 1
const rate = instance.getBoolean('onRate') ? ' rate={rate} onRate={setRate}' : ''
const docked = instance.getEnum('docked', { "false": '', "true": ' docked' })

export default {
  example: figma.code`<PlaybackBar${docked} playing={playing} time={time} duration={duration} onToggle={toggle} onSeek={seek}${rate} />`,
  imports: ["import { PlaybackBar } from \"@kolkrabbi/kol-component\""],
  id: 'PlaybackBar',
}
