// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-49013
// source=packages/component/src/organisms/MediaViewer.jsx
// component=MediaViewer
import figma from 'figma'

const instance = figma.selectedInstance
// `media` is not read: drawn from the file
// `chips` is not read: the gallery's arrows, there with more than one file
const variant = instance.getEnum('variant', { "gallery": 'gallery', "window": 'window', "inline": 'inline' })
const facts = instance.getBoolean('facts') ? ' facts={facts}' : ''
const examples = {
  gallery: figma.code`<MediaViewer open={open} media={media} index={index} onIndexChange={setIndex} onClose={close} />`,
  window: figma.code`<MediaViewer variant="window" files={files} index={index} onIndex={setIndex} onClose={close} />`,
  inline: figma.code`<MediaViewer variant="inline" file={file}${facts} />`,
}

export default {
  example: examples[variant],
  imports: ["import { MediaViewer } from \"@kolkrabbi/kol-component\""],
  id: 'MediaViewer',
}
