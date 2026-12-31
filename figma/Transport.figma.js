// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-35759
// source=packages/shell/src/Transport.jsx
// component=Transport
import figma from 'figma'

export default {
  example: figma.code`<Transport playing={playing} onPlay={setPlaying} time={time} onTime={setTime} length={length} onLength={setLength} loop={loop} onLoop={setLoop} />`,
  imports: ["import { Transport } from \"@kolkrabbi/kol-shell\""],
  id: 'Transport',
}
