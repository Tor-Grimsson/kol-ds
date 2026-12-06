// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=563-19222
// source=packages/dashboards/src/cards/RankedList.jsx
// component=RankedList
import figma from 'figma'

const instance = figma.selectedInstance
// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const variant = "default"

export default {
  example: variant === 'float'
    ? figma.code`<RankedList variant="float" rows={rows} total={931} column="Link" valueLabel="Clicks" />`
    : figma.code`<RankedList rows={rows} total={931} column="Link" valueLabel="Clicks" />`,
  imports: ["import { RankedList } from \"@kolkrabbi/kol-dashboards\""],
  id: 'RankedList',
}
