// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8698
// source=packages/component/src/utilities/OverlayLetterTool.jsx
// component=OverlayLetterTool
import figma from 'figma'

const instance = figma.selectedInstance
// `mark` is an object of points in code: the variant says which tool made it
const mark = instance.getEnum('mark', { "lasso": ' mark={lasso}', "pencil": ' mark={pencil}', "knife": ' mark={knife}', "measure": ' mark={measure}', "origin": ' origin={origin}' })

export default {
  example: figma.code`<OverlayLetterTool${mark} />`,
  imports: ["import { OverlayLetterTool } from \"@kolkrabbi/kol-component\""],
  id: 'OverlayLetterTool',
}
