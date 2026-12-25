// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-62692
// source=packages/component/src/molecules/ProfileCard.jsx
// component=ProfileCard
import figma from 'figma'

const instance = figma.selectedInstance
const name = instance.getString('name')
const email = instance.getString('email')
const size = instance.getEnum('size', { "xl": '', "lg": ' size="lg"', "md": ' size="md"', "sm": ' size="sm"' })
const open = instance.getEnum('open', { "false": '', "true": ' defaultOpen' })

export default {
  example: figma.code`<ProfileCard${size}${open} image={image} logo={logo} name="${name}" email="${email}" socials={socials} />`,
  imports: ["import { ProfileCard } from \"@kolkrabbi/kol-component\""],
  id: 'ProfileCard',
}
