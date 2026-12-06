// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=472-15120
// source=packages/component/src/organisms/SectionSplit.jsx
// component=SectionSplit
import figma from 'figma'

/* drawn as HomeFoundry uses it: align left, ratio 5/4, height 80. breakpoint is the viewport, not a prop */
const instance = figma.selectedInstance
// the set carries no text property for eyebrow, headline, body (2026-12-06): the example names them

export default {
  example: figma.code`<SectionSplit align="left" ratio="5/4" height="80" eyebrow={eyebrow} headline={headline} headlineSize="heading-01" body={body} actions={actions} media={media} />`,
  imports: ["import { SectionSplit } from \"@kolkrabbi/kol-component\""],
  id: 'SectionSplit',
}
