// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25559
// source=packages/component/src/molecules/Menu.jsx
// component=MenuFilter
import figma from 'figma'

export default {
  example: figma.code`<MenuFilter groups={groups} onPick={pick} active={active} onRemove={remove} onClear={clear} />`,
  imports: ["import { MenuFilter } from \"@kolkrabbi/kol-component\""],
  id: 'MenuFilter',
}
