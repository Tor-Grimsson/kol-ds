// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=738-5839
// source=packages/component/src/atoms/Textarea.jsx
// component=Textarea
import figma from 'figma'

// Size and look are variable modes on the instance, which Code Connect cannot read: set `size` and `variant` by hand.

export default {
  example: figma.code`<Textarea value={value} onChange={setValue} />`,
  imports: ["import { Textarea } from \"@kolkrabbi/kol-component\""],
  id: 'Textarea',
}
