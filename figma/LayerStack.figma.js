// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25547
// source=packages/component/src/organisms/LayerStack.jsx
// component=LayerStack
import figma from 'figma'

const instance = figma.selectedInstance
const group = instance.getBoolean('group') ? ' onGroup={group}' : ''

export default {
  example: figma.code`<LayerStack layers={layers} selectedIds={selectedIds} onSelect={select} onToggleSelect={toggleSelect} onToggleVisible={toggleVisible} onToggleLocked={toggleLocked} onRename={rename} onReorder={reorder}${group} />`,
  imports: ["import { LayerStack } from \"@kolkrabbi/kol-component\""],
  id: 'LayerStack',
}
