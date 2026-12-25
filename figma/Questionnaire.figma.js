// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29103
// source=packages/component/src/organisms/Questionnaire.jsx
// component=Questionnaire
import figma from 'figma'

// `count` is not read: written from `items`
// `optional` is not read: a question with no `required`
// `question` is not read: drawn from `items`

export default {
  example: figma.code`<Questionnaire items={items} onSubmit={submit} />`,
  imports: ["import { Questionnaire } from \"@kolkrabbi/kol-component\""],
  id: 'Questionnaire',
}
