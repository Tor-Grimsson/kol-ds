// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-49270
// source=packages/framework/src/website/Footer.jsx
// component=WebsiteFooter
import figma from 'figma'

/* `© <year> <owner>` and back to top. variant=desktop|phone is the breakpoint, not a prop */
export default {
  example: figma.code`<WebsiteFooter owner={owner} />`,
  imports: ["import { WebsiteFooter } from \"@kolkrabbi/kol-framework\""],
  id: 'WebsiteFooter',
}
