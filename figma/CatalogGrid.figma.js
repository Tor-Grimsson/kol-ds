// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=1682-17723
// source=packages/shell/src/CatalogGrid.jsx
// component=CatalogGrid
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// renamed 2026-12-06 from CatalogGridKolbox.figma.js (its retired set 2323:14165): CatalogGrid variant="kolbox" (kolbox's FileGrid) round ContentCard kolbox. (F4, 2026-11-19)
// that build is `browser` in code since the fold (2026-11-29) and has no set of its own; this set draws the default grid and list

const instance = figma.selectedInstance
const layout = instance.getEnum('layout', { "grid": "grid", "list": "list", "shelf": "grid" })
const card = instance.getEnum('card', { "app": "app", "catalog": "catalog", "slide": "slide", "file": "file" })
export default {
  example: figma.code`<CatalogGrid${layout === 'list' ? ' layout="list"' : ''}>{items.map((item) => <ContentCard variant="${card}" key={item.id} {...item} />)}</CatalogGrid>`,
  imports: ["import { CatalogGrid } from \"@kolkrabbi/kol-shell\"", "import { ContentCard } from \"@kolkrabbi/kol-component\""],
  id: 'CatalogGrid',
}
