// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-48505
// source=packages/component/src/organisms/ObjectControlGradient.jsx
// component=ObjectControlGradient
import figma from 'figma'

const instance = figma.selectedInstance
const kind = instance.getEnum('kind', { "linear": 'linear', "radial": 'radial', "angular": 'angular', "mesh": 'mesh', "freeform": 'freeform' })
const examples = {
  mesh: figma.code`<ObjectControlGradient kind="mesh" mesh={mesh} onMesh={setMesh} />`,
  freeform: figma.code`<ObjectControlGradient kind="freeform" freeform={freeform} onFreeform={setFreeform} />`,
}
const line = figma.code`<ObjectControlGradient kind="${kind}" points={points} onPoints={setPoints} stops={stops} selected={at} onSelect={setAt} onMove={setStops} onAdd={add} onRemove={remove} />`

export default {
  example: examples[kind] ?? line,
  imports: ["import { ObjectControlGradient } from \"@kolkrabbi/kol-component\""],
  id: 'ObjectControlGradient',
}
