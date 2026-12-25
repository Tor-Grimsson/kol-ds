// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18480
// source=packages/component/src/molecules/MediaPlayer.jsx
// component=MediaPlayer
import figma from 'figma'

const instance = figma.selectedInstance
const video = instance.getBoolean('video')
const variant = video ? '' : ' variant="audio"'
// audio is always docked
const docked = video ? instance.getEnum('docked', { "false": '', "true": ' docked' }) : ''

export default {
  example: figma.code`<MediaPlayer${variant}${docked} src={src} />`,
  imports: ["import { MediaPlayer } from \"@kolkrabbi/kol-component\""],
  id: 'MediaPlayer',
}
