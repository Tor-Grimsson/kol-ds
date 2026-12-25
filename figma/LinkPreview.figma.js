// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=213-10310
// source=packages/framework/src/LinkPreview.jsx
// component=LinkPreview
import figma from 'figma'

export default {
  example: figma.code`<LinkPreview root={sheetRef} cardFor={(href) => card(href)} />`,
  imports: ["import { LinkPreview } from \"@kolkrabbi/kol-framework\""],
  id: 'LinkPreview',
}
