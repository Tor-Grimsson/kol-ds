// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=453-23937
// source=packages/framework/src/MarkdownBody.jsx
// component=MarkdownBody
import figma from 'figma'

// `children` is not read: a slot of drawn blocks, the markdown text in `source`

export default {
  example: figma.code`<MarkdownBody source={markdown} />`,
  imports: ["import { MarkdownBody } from \"@kolkrabbi/kol-framework\""],
  id: 'MarkdownBody',
}
