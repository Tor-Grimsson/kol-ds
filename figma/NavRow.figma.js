// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18928
// source=packages/component/src/molecules/NavRow.jsx
// component=NavRow
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const label = instance.getString('label')
const size = instance.getEnum('size', { "sm": '', "xs": ' size="xs"', "md": ' size="md"' })
const icon = instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'folder')}"` : ''
const count = instance.getBoolean('showCount') ? ` count="${instance.getString('count')}"` : ''
const trailing = instance.getBoolean('trailing') ? ' trailing={trailing}' : ''

export default {
  example: instance.getEnum('heading', { "false": false, "true": true })
    ? figma.code`<NavRow heading label="${label}"${count}>{rows}</NavRow>`
    : figma.code`<NavRow${size}${icon} label="${label}"${count}${trailing} selected={selected} onClick={onClick} />`,
  imports: ["import { NavRow } from \"@kolkrabbi/kol-component\""],
  id: 'NavRow',
}
