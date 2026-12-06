// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=471-15015
// source=packages/component/src/organisms/SectionCta.jsx
// component=SectionCta
import figma from 'figma'

/* the editorial form with rows (kolkrabbi.io's SectionCtaWrapper). breakpoint is the viewport, not a prop */
const instance = figma.selectedInstance
// the set carries no text property for promptLabel, heading, contactLabel, email (2026-12-06): the example names them
const eyebrow = instance.getString('eyebrow')

export default {
  example: figma.code`<SectionCta eyebrow="${eyebrow}" promptLabel={promptLabel} heading={heading} contactLabel={contactLabel} email={email} />`,
  imports: ["import { SectionCta } from \"@kolkrabbi/kol-component\""],
  id: 'SectionCta',
}
