// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-20849
// source=packages/component/src/organisms/DocumentEditor.jsx
// component=DocumentEditor
import figma from 'figma'

export default {
  example: figma.code`<DocumentEditor name={name} text={text} savedAt={savedAt} onSave={save} onClose={close} />`,
  imports: ["import { DocumentEditor } from \"@kolkrabbi/kol-component\""],
  id: 'DocumentEditor',
}
