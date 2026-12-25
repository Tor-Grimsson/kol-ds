// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29654
// source=packages/component/src/organisms/RailKit.jsx
// component=RailNav
import figma from 'figma'
export default {
  example: figma.code`<Rail role="bottom" nav={<RailNav items={views} value={view} onChange={setView} />} header={<RailHeader title={title} />}>{children}</Rail>`,
  imports: ["import { Rail, RailHeader, RailNav } from \"@kolkrabbi/kol-component\""],
  id: 'RailNav',
}
