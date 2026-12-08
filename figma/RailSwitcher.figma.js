// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3064-14525
// source=packages/component/src/organisms/RailSwitcher.jsx
// component=RailSwitcher
import figma from 'figma'
// kolbox: one look (the theme's `.kol-rail-switcher` chrome); `variant` is accepted and does nothing in code.

const instance = figma.selectedInstance
// `mark` swaps the glyph in the 32 tile; the code takes it as the `mark` node (the host's identity mark)
const mark = instance.getInstanceSwap('mark')

export default {
  example: figma.code`<RailSwitcher mark={${mark}} items={spaces} foot={foot} value={space} onSelect={setSpace} onMark={openMainMenu} />`,
  imports: ["import { RailSwitcher } from \"@kolkrabbi/kol-component\""],
  id: 'RailSwitcher',
}
