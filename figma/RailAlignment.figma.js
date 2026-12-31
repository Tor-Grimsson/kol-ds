// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=744-9566
// source=packages/component/src/organisms/RailSections.jsx
// component=RailAlignment
import figma from 'figma'

export default {
  example: figma.code`<RailAlignment onAlign={align} onDistribute={distribute} onTidy={tidy} />`,
  imports: ["import { RailAlignment } from \"@kolkrabbi/kol-component\""],
  id: 'RailAlignment',
}
