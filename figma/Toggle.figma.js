// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3700-11956
// source=packages/component/src/atoms/Toggle.jsx
// component=Toggle
import figma from 'figma'

// Size and corner are variable modes on the instance, which Code Connect cannot read: set `size` by hand.
const instance = figma.selectedInstance
const plain = instance.getEnum('plain', { true: true, false: false })
const look = plain ? ' variant="plain"' : instance.getEnum('filled', { true: ' variant="primary"', false: '' })
const state = instance.getEnum('state', { rest: '', hover: '', pressed: ' pressed', disabled: ' disabled' })
const swap = instance.getInstanceSwap('icon glyph')
const icon = (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || 'bookmark'
const alone = plain || instance.getBoolean('iconOnly')
const beside = !alone && instance.getBoolean('icon') ? ` icon="${icon}"` : ''

export default {
  example: alone
    ? figma.code`<Toggle${look} icon="${icon}" label="${icon}"${state} onChange={setOn} />`
    : figma.code`<Toggle${look}${beside}${state} onChange={setOn}>${instance.getString('label')}</Toggle>`,
  imports: ["import { Toggle } from \"@kolkrabbi/kol-component\""],
  id: 'Toggle',
}
