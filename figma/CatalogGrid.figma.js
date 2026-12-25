// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-65865
// source=packages/shell/src/CatalogGrid.jsx
// component=CatalogGrid
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// renamed 2026-12-06 from CatalogGridKolbox.figma.js (its retired set 2323:14165): CatalogGrid variant="kolbox" (kolbox's FileGrid) round ContentCard kolbox. (F4, 2026-11-19)

const instance = figma.selectedInstance
const list = instance.getEnum('list', { "false": false, "true": true })
const stack = instance.getEnum('stack', { "false": false, "true": true })
const layout = stack ? ' layout="list" listLayout="stack"' : list ? ' layout="list"' : ''
const children = instance.getSlot('children')

export default {
  example: figma.code`<CatalogGrid${layout}>${children}</CatalogGrid>`,
  imports: ["import { CatalogGrid } from \"@kolkrabbi/kol-shell\""],
  id: 'CatalogGrid',
}
