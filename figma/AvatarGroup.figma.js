// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-16000
// source=packages/component/src/atoms/Avatar.jsx
// component=AvatarGroup
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('size', { "xs": ' size="xs"', "24": ' size="24"', "sm": '', "md": ' size="md"', "lg": ' size="lg"', "xl": ' size="xl"' })

export default {
  example: figma.code`<AvatarGroup${size} max={3}>
  {people.map((p) => <Avatar key={p.id} src={p.src} initial={p.initial} alt={p.name} />)}
</AvatarGroup>`,
  imports: ["import { AvatarGroup, Avatar } from \"@kolkrabbi/kol-component\""],
  id: 'AvatarGroup',
}
