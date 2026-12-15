// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=1632-8621
// source=packages/component/src/molecules/ButtonSplit.jsx
// component=ButtonSplit
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ButtonSplitKolbox.figma.js (its retired set 2323:11840): ButtonSplit variant="kolbox"; iconOnly=false is the name half and the chevron half (the document title). (F4, 2026-11-19)

// ButtonSplit (plan-2026-11-12-one-header W4): the main action · a 1px divider · the ⌄ (12) opening the menu of the other
// actions. variant default · float; tone grey is the float well.
const instance = figma.selectedInstance
// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const float = false
const size = instance.getEnum('size', { sm: 'sm', md: 'md', lg: 'lg' })
const grey = '' // `grey` left with float
// ghost (2026-12-06, FigmaLibraryGapsSecondPass item 4): tone="ghost", transparent halves and oq-64 ink
const ghost = instance.getEnum('ghost', { "false": '', "true": ' tone="ghost"' })

export default {
  example: float
    ? figma.code`<ButtonSplit variant="float"${grey} icon="download" onClick={exportPng} items={[{ label: 'Export loop (webm)', onPress: exportLoop }, { label: 'Record', onPress: record }, { label: 'Batch export', onPress: batch }]}>Export PNG</ButtonSplit>`
    : figma.code`<ButtonSplit${size === 'md' ? '' : ` size="${size}"`}${ghost} onClick={run} items={items}>Run</ButtonSplit>`,
  imports: ["import { ButtonSplit } from \"@kolkrabbi/kol-component\""],
  id: 'ButtonSplit',
}
