import MarkdownBody, { headingId } from './MarkdownBody.jsx'

const OUTSIDE = /^(https?:|mailto:)/
const resolve = ({ name, heading, embed }) => (embed ? null : `#${headingId(heading ?? name)}`)
const renderLink = ({ href, children }) => (OUTSIDE.test(href) ? null : <span data-link-inert className="underline decoration-[color:var(--kol-ui-line-strong)] decoration-1 underline-offset-2">{children}</span>)

/** MarkdownPreview: A markdown file as `KindPreview` shows it, `MarkdownBody` in the `docs` style. A link to another page shows its label and opens nothing: the preview does not know where that page is. */
export default function MarkdownPreview({ source }) {
  return <MarkdownBody variant="docs" source={source} resolve={resolve} renderLink={renderLink} />
}
