// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=672-25063
// source=packages/component/src/atoms/Text.jsx
// component=Text
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { 'title': 'title', 'body': 'body', 'label': 'label', 'row': 'row', 'help': 'help', 'value': 'value', 'meta': 'meta', 'mono': 'mono' })
const ink = instance.getEnum('ink', { 'emphasis': 'emphasis', 'scream': 'scream', 'strong': 'strong', 'body': 'body', 'meta': 'meta', 'quiet': 'quiet' })

export default {
  example: figma.code`<Text variant="${variant}" ink="${ink}">${instance.getString('children')}</Text>`,
  imports: ["import { Text } from \"@kolkrabbi/kol-component\""],
  id: 'Text',
}
