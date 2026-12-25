// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-28822
// source=packages/component/src/organisms/AlertDialog.jsx
// component=AlertDialog
import figma from 'figma'

export default {
  example: figma.code`<AlertDialog open={open} title={title} description={description} action="Leave" onCancel={close} onAction={leave} />`,
  imports: ["import { AlertDialog } from \"@kolkrabbi/kol-component\""],
  id: 'AlertDialog',
}
