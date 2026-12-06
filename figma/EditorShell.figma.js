// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3131-231
// source=packages/component/src/utilities/EditorShell.jsx
// component=EditorShell
import figma from 'figma'

const instance = figma.selectedInstance
// every region is a slot; docked=true is the docked build (topbar, the two rails, the canvas footer and the floating toolbar)
const docked = instance.getEnum('docked', { "false": false, "true": true })

export default {
  example: docked
    ? figma.code`<EditorShell docked topbar={topbar} left={left} right={right} canvasFooter={canvasFooter} toolbar={toolbar}>{canvas}</EditorShell>`
    : figma.code`<EditorShell topbar={topbar} leftHeader={leftHeader} left={left} leftFooter={leftFooter} canvasHeader={canvasHeader} canvasFooter={canvasFooter} rightHeader={rightHeader} right={right} rightFooter={rightFooter}>{canvas}</EditorShell>`,
  imports: ["import { EditorShell } from \"@kolkrabbi/kol-component\""],
  id: 'EditorShell',
}
