// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=614-35307
// source=packages/component/src/molecules/PlayTile.jsx
// component=AudioTile
import figma from 'figma'

const instance = figma.selectedInstance
const video = instance.getEnum('video', { "false": '', "true": ' media="video" poster={poster}' })

// `cover` is not read: read from the file itself
// `play` is not read: the hover state

export default {
  example: figma.code`<AudioTile${video} src={src} />`,
  imports: ["import { AudioTile } from \"@kolkrabbi/kol-component\""],
  id: 'AudioTile',
}
