// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-39998
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneFigures
import figma from 'figma'

// the figures slot holds the drawn figures; in code each is `{ label, value, note? }` in `items`

export default {
  example: figma.code`<PhoneFigures items={items} />`,
  imports: ["import { PhoneFigures } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneFigures',
}
