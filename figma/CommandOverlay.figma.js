// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=2930-12204
// source=packages/component/src/organisms/CommandOverlay.jsx
// component=CommandOverlay
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from CommandOverlayKolbox.figma.js (its retired set 2323:14099): CommandOverlay variant="kolbox" (kolbox's search modal); its header, body and footer are built from groups. (F4, 2026-11-19)

const instance = figma.selectedInstance
// `tabs` and `anchor` left the set; `grouped` is the grouped build (`groups`)
const tabs = 'false'
const anchor = 'false'
const grouped = instance.getEnum('grouped', { "false": '', "true": ' groups={groups}' })
const tb = tabs === 'true' ? ' tabs={tabs} shortcutHint="⌘K"' : ''
const an = anchor === 'true' ? ' anchor={dockRef}' : ''
export default {
  example: figma.code`<CommandOverlay open={open} onClose={close} results={results} suggestions={suggestions} query={query} onQueryChange={setQuery} onSelect={go} placeholder="Search…"${grouped}${tb}${an} />`,
  imports: ["import { CommandOverlay } from \"@kolkrabbi/kol-component\""],
  id: 'CommandOverlay',
}
