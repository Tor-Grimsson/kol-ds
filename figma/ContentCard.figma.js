// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-63970
// source=packages/component/src/molecules/ContentCard.jsx
// component=ContentCard
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ContentCardKolbox.figma.js (its retired set 2323:12558): ContentCard variant="kolbox" (kolbox's FileCard). (F4, 2026-11-19)

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "article": "article", "app": "app", "catalog": "catalog", "file": "file", "slide": "slide", "showcaseCanvas": "showcaseCanvas", "showcase": "showcase", "record": "record" })
const hero = instance.getEnum('hero', { "true": true, "false": false })
// record is not a `variant` in code: a card given a `file` draws it, and settings and trash are its two actions
const settings = instance.getBoolean('settings') ? ' onSettings={openSettings}' : ''
const trash = instance.getBoolean('trash') ? ' onRemove={remove}' : ''

export default {
  example: variant === 'record'
    ? figma.code`<ContentCard file={file} media={media} meta={meta} onOpen={open} onSelect={select}${settings}${trash} />`
    : variant === 'showcase'
    ? figma.code`<ContentCard variant="showcase" ratio="auto" title={title} meta={meta} media={media} href={href} />`
    : variant === 'article'
    ? figma.code`<ContentCard variant="article"${hero ? ' hero' : ''} media={media} eyebrow={eyebrow} title={title} body={body} date={date} href={href} />`
    : figma.code`<ContentCard variant="${variant}" media={media} title={title} date={date} size={size} href={href} />`,
  imports: ["import { ContentCard } from \"@kolkrabbi/kol-component\""],
  id: 'ContentCard',
}
