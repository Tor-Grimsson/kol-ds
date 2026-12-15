// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=1682-19067
// source=packages/shell/src/CatalogPage.jsx
// component=CatalogPage
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// renamed 2026-12-06 from CatalogPageKolbox.figma.js (its retired set 2323:14281): CatalogPage variant="kolbox" (kolbox's Browser, the home page). (F4, 2026-11-19)
// that build is `browser` in code since the fold (2026-11-29) and has no set of its own; this set draws the presets

const instance = figma.selectedInstance
const preset = instance.getEnum('preset', { "catalog": "catalog", "app": "app", "shelf": "shelf" })
export default {
  example: figma.code`<CatalogPage${preset === 'catalog' ? '' : ` preset="${preset}"`} items={items} toCard={toCard} />`,
  imports: ["import { CatalogPage } from \"@kolkrabbi/kol-shell\""],
  id: 'CatalogPage',
}
