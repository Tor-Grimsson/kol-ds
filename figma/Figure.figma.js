// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=241-12365
// source=packages/component/src/atoms/Figure.jsx
// component=Figure
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getBoolean('showLabel') ? ` label="${instance.getString('label')}"` : ''
const caption = instance.getBoolean('showCaption') ? ` caption="${instance.getString('caption')}"` : ''

export default {
  example: instance.getEnum('src', { "false": false, "true": true })
    ? figma.code`<Figure src={src} alt={alt}${caption} />`
    : figma.code`<Figure${label}${caption}>${instance.getSlot('children')}</Figure>`,
  imports: ["import { Figure } from \"@kolkrabbi/kol-component\""],
  id: 'Figure',
}
