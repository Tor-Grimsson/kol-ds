// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=2910-7794
// source=packages/component/src/molecules/Breadcrumb.jsx
// component=Breadcrumb
import figma from 'figma'

const instance = figma.selectedInstance
const lg = instance.getEnum('lg', { "false": '', "true": ' size="lg"' })

export default {
  example: figma.code`<Breadcrumb${lg} items={['Workspace', 'Analytics', 'Overview']} />`,
  imports: ["import { Breadcrumb } from \"@kolkrabbi/kol-shell\""],
  id: 'Breadcrumb',
}
