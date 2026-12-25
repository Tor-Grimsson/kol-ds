// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-62611
// source=packages/framework/src/ThemeToggle.jsx
// component=ThemeToggle
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "button": "button", "flush": "flush", "row": "row" })
const size = instance.getEnum('size', { "xs": '', "sm": ' size="sm"', "md": ' size="md"', "lg": ' size="lg"' })
const label = instance.getEnum('label', { "true": '', "false": ' label={false}' })

export default {
  example: variant === 'row'
    ? figma.code`<ThemeToggle variant="row" />`
    : figma.code`<ThemeToggle${variant === 'flush' ? ' variant="flush"' : ''}${size}${label} />`,
  imports: ["import { ThemeToggle } from \"@kolkrabbi/kol-framework\""],
  id: 'ThemeToggle',
}
