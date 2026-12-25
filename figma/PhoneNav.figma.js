// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=558-33382
// source=packages/shell/src/PhoneNav.jsx
// component=PhoneNav
import figma from 'figma'

// the items slot holds the drawn places; in code each is an entry in `items`

export default {
  example: figma.code`<PhoneNav items={items} currentPath={path} onNavigate={go} />`,
  imports: ["import { PhoneNav } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneNav',
}
