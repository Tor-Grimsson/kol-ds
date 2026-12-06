// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=1256-4861
// source=packages/component/src/molecules/LinkAddRow.jsx
// component=LinkAddRow
import figma from 'figma'
const instance = figma.selectedInstance
// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const variant = "default"
export default {
  example: figma.code`<LinkAddRow${variant === 'float' ? ' variant="float"' : ''} title="kol-vault" href={url} onAdd={addLink} />`,
  imports: ["import { LinkAddRow } from \"@kolkrabbi/kol-component\""],
  id: 'LinkAddRow',
}
