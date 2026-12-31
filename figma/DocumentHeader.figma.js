// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-42678
// source=packages/framework/src/DocumentHeader.jsx
// component=DocumentHeader
import figma from 'figma'

export default {
  example: figma.code`<DocumentHeader title={client} tabs={tabs} value={value} onChange={navigate} menus={[{ label: 'Assets', items, current }]} />`,
  imports: ["import { DocumentHeader } from \"@kolkrabbi/kol-framework\""],
  id: 'DocumentHeader',
}
