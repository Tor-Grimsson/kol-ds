// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-47956
// source=packages/component/src/organisms/TransformationsPanel.jsx
// component=TransformationsPanel
import figma from 'figma'

export default {
  example: figma.code`<TransformationsPanel origin={view.origin} placing={view.placing} onView={onView} onTransform={transform} canAlign onAlign={align} canCombine onCombine={combine} />`,
  imports: ["import { TransformationsPanel } from \"@kolkrabbi/kol-component\""],
  id: 'TransformationsPanel',
}
