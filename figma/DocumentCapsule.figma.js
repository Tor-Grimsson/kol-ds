// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=570-19788
// source=packages/shell/src/DocumentCapsule.jsx
// component=DocumentCapsule
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from DocumentCapsuleKolbox.figma.js (its retired set 2323:11549): DocumentCapsule variant="kolbox": the top rail's document title; open is its menu open. (F4, 2026-11-19)

export default {
  example: figma.code`<DocumentCapsule name="Still in motion" status="Saved" statusIcon="check" onBack={back} menuItems={menuItems} />`,
  imports: ["import { DocumentCapsule } from \"@kolkrabbi/kol-shell\""],
  id: 'DocumentCapsule',
}
