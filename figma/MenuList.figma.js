// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25551
// source=packages/component/src/molecules/MenuList.jsx
// component=MenuList
import figma from 'figma'

// `rows` is not read: a slot of MenuRows, the `items` list in code

export default {
  example: figma.code`<MenuPanel><MenuList items={items} /></MenuPanel>`,
  imports: ["import { MenuList, MenuPanel } from \"@kolkrabbi/kol-component\""],
  id: 'MenuList',
}
