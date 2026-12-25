// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18950
// source=packages/component/src/molecules/Pagination.jsx
// component=Pagination
import figma from 'figma'

const instance = figma.selectedInstance
// `pages` is not read: the page buttons, drawn from `page` and `count`
const numbers = instance.getBoolean('numbers') ? '' : ' numbers={false}'
const labels = instance.getEnum('labels', { "true": '', "false": ' labels={false}' })

export default {
  example: figma.code`<Pagination page={page} count={12} onChange={setPage}${labels}${numbers} />`,
  imports: ["import { Pagination } from \"@kolkrabbi/kol-component\""],
  id: 'Pagination',
}
