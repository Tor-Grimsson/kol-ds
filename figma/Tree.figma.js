// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25546
// source=packages/component/src/molecules/Tree.jsx
// component=Tree
import figma from 'figma'

// `items` is not read: a slot of rows, the `items` list in code

export default {
  example: figma.code`<Tree items={items} selected={selected} onSelect={onSelect} />`,
  imports: ["import { Tree } from \"@kolkrabbi/kol-component\""],
  id: 'Tree',
}
