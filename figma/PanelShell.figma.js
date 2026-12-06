// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3131-110
// source=packages/component/src/utilities/Popover.jsx
// component=PanelShell
import figma from 'figma'

const instance = figma.selectedInstance
// header, body and footer are slots; the header slot holds PanelShellHeader (title, leading, actions, close), which are PanelShell's own props in code
const footer = instance.getBoolean('showFooter') ? ' footer={footer}' : ''

export default {
  example: figma.code`<PanelShell title={title} leading={leading} actions={actions} onClose={close}${footer}>{body}</PanelShell>`,
  imports: ["import { PanelShell } from \"@kolkrabbi/kol-component\""],
  id: 'PanelShell',
}
