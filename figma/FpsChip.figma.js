// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-42681
// source=packages/component/src/atoms/FpsChip.jsx
// component=FpsChip
import figma from 'figma'

// `label` is not read: the chip counts the frames itself

export default {
  example: figma.code`<FpsChip show />`,
  imports: ["import { FpsChip } from \"@kolkrabbi/kol-component\""],
  id: 'FpsChip',
}
