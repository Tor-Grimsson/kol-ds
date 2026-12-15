// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=52-308
// source=packages/component/src/molecules/ContentCard.jsx
// component=ContentCard
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ContentCardKolbox.figma.js (its retired set 2323:12558): ContentCard variant="kolbox" (kolbox's FileCard). (F4, 2026-11-19)
// rebuilt 2026-11-07: ContentMedia (cover) + ContentText (the plate's type ramp); overlays and verbs are the call site's
const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "article": "article", "app": "app", "catalog": "catalog", "file": "file", "slide": "slide", "work": "work", "typeface": "typeface", "showcase": "showcase" })
const hero = instance.getEnum('hero', { "true": true, "false": false })
export default {
  example: variant === 'work'
    ? figma.code`<ContentCard variant="work" ratio="auto" title={title} meta={meta} media={media} href={href} />`
    : variant === 'article'
    ? figma.code`<ContentCard variant="article"${hero ? ' hero' : ''} media={media} eyebrow={eyebrow} title={title} body={body} date={date} href={href} />`
    : figma.code`<ContentCard variant="${variant}" media={cover} title={title} date={savedAt} size={bytes} verbs={verbs} />`,
  imports: ["import { ContentCard } from \"@kolkrabbi/kol-component\""],
  id: 'ContentCard',
}
