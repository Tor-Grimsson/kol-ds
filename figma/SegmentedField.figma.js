// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25529
// source=packages/component/src/molecules/SegmentedField.jsx
// component=SegmentedField
import figma from 'figma'

const instance = figma.selectedInstance
const code = ['character 1', 'character 2', 'character 3', 'character 4'].map((c) => instance.getString(c)).join('').trim()
const valid = instance.getBoolean('valid') ? ' valid' : ''
const invalid = instance.getBoolean('invalid') ? ' invalid' : ''

export default {
  example: figma.code`<SegmentedField aria-label="Sign-in code" defaultValue="${code}"${valid}${invalid} onComplete={submit} />`,
  imports: ["import { SegmentedField } from \"@kolkrabbi/kol-component\""],
  id: 'SegmentedField',
}
