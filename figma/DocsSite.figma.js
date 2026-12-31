// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-9779
// source=packages/shell/src/DocsSite.jsx
// component=DocsSite
import figma from 'figma'

// `page` is not read: the address says whether the site shows its home or a page

export default {
  example: figma.code`<DocsSite name="KOL" markSvg={markSvg} line={line} sections={sections} />`,
  imports: ["import { DocsSite } from \"@kolkrabbi/kol-shell\""],
  id: 'DocsSite',
}
