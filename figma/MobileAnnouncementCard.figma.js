// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=618-33629
// source=packages/component/src/molecules/MobileAnnouncementCard.jsx
// component=MobileAnnouncementCard
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const line = instance.getString('line')
const compact = instance.getEnum('compact', { "false": "card", "true": "compact" })

export default {
  example: compact === 'compact'
    ? figma.code`<MobileAnnouncementCard compact picture={picture} title="${title}" />`
    : figma.code`<MobileAnnouncementCard picture={picture} title="${title}" line="${line}" action={action} onAction={onAction} />`,
  imports: ["import { MobileAnnouncementCard } from \"@kolkrabbi/kol-component\""],
  id: 'MobileAnnouncementCard',
}
