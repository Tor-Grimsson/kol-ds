// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=647-883
// source=packages/icons/src
// component=Icon
import figma from 'figma'

const suffix = figma.selectedInstance.getEnum('solid', { "true": "-solid", "false": "" })

export default {
  example: figma.code`<IconLoader name="play-large${suffix}" />`,
  imports: ["import { IconLoader } from \"@kolkrabbi/kol-component\""],
  id: 'play-large',
}
