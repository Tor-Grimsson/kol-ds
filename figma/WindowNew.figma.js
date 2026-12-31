// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=744-16930
// source=packages/component/src/organisms/WindowNew.jsx
// component=WindowNew
import figma from 'figma'

export default {
  example: figma.code`<WindowNew groups={groups} kinds={kinds} kind={kind} onKind={setKind} onCreate={create} onClose={close} />`,
  imports: ["import { WindowNew } from \"@kolkrabbi/kol-component\""],
  id: 'WindowNew',
}
