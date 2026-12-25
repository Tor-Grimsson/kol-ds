// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-67917
// source=packages/component/src/organisms/ColumnBrowser.jsx
// component=ColumnBrowser
import figma from 'figma'

// `columns` is not read: drawn from `objects` and `prefix`
// `preview` is not read: the picked file, drawn by the part or by `renderPreview`
// `back` is not read: the folder's name, from `prefix`
// `marquee` is not read: state, while dragging
// `stack` is not read: the narrow layout, chosen by the box's width

export default {
  example: figma.code`<ColumnBrowser objects={objects} prefix={prefix} onPrefix={setPrefix} onPick={setPicked} urlOf={urlOf} />`,
  imports: ["import { ColumnBrowser } from \"@kolkrabbi/kol-component\""],
  id: 'ColumnBrowser',
}
