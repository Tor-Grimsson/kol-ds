// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=743-10469
// source=packages/component/src/organisms/LeftBar.jsx
// component=EditBar
import figma from 'figma'

export default {
  example: figma.code`<EditBar list={list} tiles={tiles} params={params} pick={pick} search={search} onSearch={setSearch} view={view} onView={setView} />`,
  imports: ["import { EditBar } from \"@kolkrabbi/kol-component\""],
  id: 'EditBar',
}
