// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=625-71061
// source=packages/framework/src/PageHero.jsx
// component=PageHero
import figma from 'figma'

const instance = figma.selectedInstance
const backLabel = instance.getString('backLabel')
const label = instance.getString('label')
const title = instance.getString('title')
const lede = instance.getString('lede')

export default {
  example: figma.code`<PageHero backTo={backTo} backLabel="${backLabel}" label="${label}" title="${title}" lede="${lede}" />`,
  imports: ["import { PageHero } from \"@kolkrabbi/kol-framework\""],
  id: 'PageHero',
}
