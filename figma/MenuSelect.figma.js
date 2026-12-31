// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25534
// source=packages/component/src/molecules/MenuSelect.jsx
// component=MenuSelect
import figma from 'figma'

// `open` is not read: state
// `trigger` is not read: a slot with the Button, which the part draws from `label`, `variant`, `icon` and `size`

export default {
  example: figma.code`<MenuSelect label="Options" items={items} />`,
  imports: ["import { MenuSelect } from \"@kolkrabbi/kol-component\""],
  id: 'MenuSelect',
}
