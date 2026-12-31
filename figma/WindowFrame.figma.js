// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=744-15177
// source=packages/component/src/organisms/WindowFrame.jsx
// component=WindowFrame
import figma from 'figma'

export default {
  example: figma.code`<WindowFrame title={title} footer={footer} aside={aside} onClose={close}>{content}</WindowFrame>`,
  imports: ["import { WindowFrame } from \"@kolkrabbi/kol-component\""],
  id: 'WindowFrame',
}
