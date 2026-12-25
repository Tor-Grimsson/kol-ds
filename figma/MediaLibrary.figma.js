// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=625-74757
// source=packages/component/src/organisms/MediaLibrary.jsx
// component=MediaLibrary
import figma from 'figma'

const instance = figma.selectedInstance
const modal = instance.getEnum('modal', { "false": "library", "true": "modal" })

export default {
  example: modal === 'modal'
    ? figma.code`<MediaLibrary variant="modal" open={open} client={client} onClose={close} onSelect={pick} />`
    : figma.code`<MediaLibrary variant="library" client={client} />`,
  imports: ["import { MediaLibrary } from \"@kolkrabbi/kol-component\""],
  id: 'MediaLibrary',
}
