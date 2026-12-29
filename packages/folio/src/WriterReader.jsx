import { useMemo } from 'react'
import { CodeBlock, MobileLargeTitle } from '@kolkrabbi/kol-component'
import { MarkdownBody } from '@kolkrabbi/kol-framework'
import { ReaderPage } from '@kolkrabbi/kol-shell'
import { drawingsToEmbeds, inkDrawings } from './drawing.js'
import { prismOf, useCodeTheme } from './Fence.jsx'

export const useDrawingInk = () => (useCodeTheme() === 'dark' ? '#FFFFFF' : '#000000')

/** DrawnMarkdown: MarkdownBody, with the drawings kept at a document's foot in their places, their ink the page's (`ink`, or the theme's). */
export function DrawnMarkdown({ source, ink, ...rest }) {
  const own = useDrawingInk()
  const drawn = useMemo(() => drawingsToEmbeds(source), [source])
  const resolve = Object.keys(drawn.drawings).length ? ({ name }) => drawn.drawings[name] && inkDrawings(drawn.drawings[name], ink ?? own) : undefined
  return <MarkdownBody variant="docs" source={drawn.source} resolve={resolve} {...rest} />
}

function partsOf(format, source) {
  if (format === 'md') {
    const at = /^\s*#\s+(.+)\n?/.exec(source)
    return { title: at?.[1].trim(), body: at ? source.slice(at[0].length) : source }
  }
  if (format !== 'rich') return { body: source }
  const d = new DOMParser().parseFromString(source, 'text/html').body
  const head = d.firstElementChild?.tagName === 'H1' ? d.firstElementChild : null
  const title = head?.textContent.trim()
  if (title) head.remove()
  return { title, body: d.innerHTML }
}

/**
 * WriterReader: the document as it reads, in Folio's reader, without its writer.
 *
 * @param {'md'|'rich'|'txt'|'code'} format
 * @param {string}    source      the document; markdown without its frontmatter
 * @param {string}    [ext]       a code document's
 * @param {string}    name        the title of one that has no heading, on a desk
 * @param {boolean}   [mobile]    one column on the mobile margin
 * @param {ReactNode} [top]       the bar over it, on a desk
 * @param {Object}    [ground]    the page's paper and ink, `groundOf`
 * @param {string}    [ink]       the page's own ink, which its drawings take; else the theme's
 */
export default function WriterReader({ format, source, ext, name, mobile = false, top, ground = {}, ink }) {
  const own = useDrawingInk()
  const codeDark = useCodeTheme() === 'dark'
  const { title, body } = useMemo(() => partsOf(format, source), [format, source])
  const text = format === 'code' ? <CodeBlock language={prismOf(ext)} code={body} />
    : format === 'rich' ? <div data-markdown="docs" className="break-words" dangerouslySetInnerHTML={{ __html: inkDrawings(body, ink ?? own) }} />
      : format === 'txt' ? <div data-markdown="docs" className="break-words"><p className="whitespace-pre-wrap">{body}</p></div>
        : <DrawnMarkdown source={body} ink={ink} codeDark={codeDark} />
  if (!mobile) return <div {...ground} className="flex min-h-0 flex-1 flex-col bg-surface-primary text-surface-on-primary" data-writer-reader><ReaderPage ground={false} top={top} title={title ?? name}>{text}</ReaderPage></div>
  return (
    <div {...ground} className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain bg-surface-primary px-(--kol-phone-margin) pt-2 pb-[max(32px,var(--kol-safe-bottom))] text-surface-on-primary" data-writer-reader>
      {title && <MobileLargeTitle className="pb-6 whitespace-normal! break-words">{title}</MobileLargeTitle>}
      <article data-markdown="docs" data-reader-text data-type-free className="flex w-full flex-col">{text}</article>
    </div>
  )
}
