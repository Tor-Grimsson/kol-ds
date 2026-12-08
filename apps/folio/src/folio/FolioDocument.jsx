/* Folio — a chapter of a book (/<collection>/<id>), in folio's kolbox frame (plan-2026-12-06-folio-in-kolbox W3): the
   Rail turns to the book (back to its shelf, the book's name, its chapters with the open one's headings under it), the
   top bar carries the path and the book's actions (language, originals, edit), the text is one centred column on the
   `folio` markdown set and scrolls inside the frame. The old three columns are in _local/retired/162-folio-in-kolbox/w1/. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Button, FileQuickLook, CodeBlock, Figure, NavRow, SectionText, TreeRow } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { VOLUMES, findDoc, bodyOf, urlOf, docByKey } from './shelf'
import { fmtDate } from '../lib/catalogue'
import { relatedOf, tagsOfBook } from '../lib/books'
import { Flags, LangToggle } from './Chrome'
import FolioBrowser from './Browser'
import { fenceOf, prismOf, useCodeTheme } from './Fence'
import { figureOf, Player, mediaKind } from './Media'
import { useSettings, saveReading } from './settings'
import { client } from './client'

const SIGNIN = client().read('signin')
const TIMELINE = client().read('timeline')
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const textOf = (children) => (Array.isArray(children) ? children.map(textOf).join('') : typeof children === 'object' && children ? textOf(children.props?.children) : String(children ?? ''))

/* the markdown, set in the reader's family; text runs at the measure, tables and code use the column (breakout grid) */
const MD = {
  h1: ({ children }) => <h2 id={slug(textOf(children))} className="scroll-mt-6 [&_a]:text-inherit [&_a]:no-underline">{children}</h2>,
  h2: ({ children }) => <h2 id={slug(textOf(children))} className="scroll-mt-6 [&_a]:text-inherit [&_a]:no-underline">{children}</h2>,
  h3: ({ children }) => <h3 id={slug(textOf(children))} className="scroll-mt-6 [&_a]:text-inherit [&_a]:no-underline">{children}</h3>,
  h4: ({ children }) => <h4 className="text-muted">{children}</h4>,
  ul: ({ children }) => <ul className="flex list-disc flex-col gap-[0.5em] pl-[1.5em] marker:text-accent">{children}</ul>,
  ol: ({ children }) => <ol className="flex list-decimal flex-col gap-[0.5em] pl-[1.5em] marker:font-semibold marker:text-accent">{children}</ol>,
  blockquote: ({ children }) => <blockquote className="flex flex-col gap-4 border-l-3 border-accent py-1 pl-6">{children}</blockquote>,
  a: ({ href = '', children }) => mediaKind(href) ? <Player href={href}>{children}</Player> : href.startsWith('/')
    /* a link into the library stays in Folio: the same document at Folio's address */
    ? <Link to={href.replace(/^\/library\/(?=[^/]+\/)/, '/')} className="text-accent underline decoration-1 underline-offset-2 hover:decoration-2">{children}</Link>
    : <a href={href} target="_blank" rel="noreferrer" className="text-accent underline decoration-1 underline-offset-2 hover:decoration-2">{children}</a>,
  strong: ({ children }) => <b className="font-bold">{children}</b>,
  hr: () => <hr className="border-border" />,
  img: (props) => <Figure {...figureOf(props)} />,
  /* a paragraph that only holds an image is the figure itself */
  p: ({ node, children }) => (node?.children?.length === 1 && node.children[0].tagName === 'img' ? <>{children}</>
    /* a paragraph holding a player is a block: the player's boxes are not allowed inside a <p> */
    : node?.children?.some((c) => c.tagName === 'a' && mediaKind(c.properties?.href)) ? <div className="flex flex-col">{children}</div> : <p>{children}</p>),
  table: ({ children }) => <div data-wide className="w-full max-w-panel justify-self-center overflow-x-auto"><table className="w-full border-collapse">{children}</table></div>,
  th: ({ children }) => <th className="border-b-2 border-border py-2 pr-4 text-left text-muted">{children}</th>,
  td: ({ children }) => <td className="border-b border-border py-2.5 pr-4 align-top">{children}</td>,
  /* indented passages in the old archive files parse as code blocks — they read as text, wrapped */
  pre: ({ children }) => {
    const dark = useCodeTheme() === 'dark'
    const fence = fenceOf(children)
    return fence ? <CodeBlock header {...fence} dark={dark} /> : <div data-wide className="w-full max-w-panel justify-self-center whitespace-pre-wrap break-words bg-field p-5">{children}</div>
  },
  code: ({ children }) => <code className="rounded-[3px] bg-field px-1">{children}</code>,
}

/* the record a document is (library.js DATED → the Records timeline row) */
const recordOf = (title) => TIMELINE.find((r) => r.title === title)

/* W2 — whether the originals can be read here: one probe of the first original with the sign-in cookie */
function useSignedIn(url) {
  const [state, setState] = useState('unknown')
  useEffect(() => {
    if (!url) return
    let live = true
    fetch(url, { method: 'HEAD', credentials: 'include' })
      .then((r) => live && setState(r.status === 401 || r.status === 403 ? 'out' : 'in'))
      .catch(() => live && setState('unknown'))
    return () => { live = false }
  }, [url])
  return state
}

/* W10 — remember how far down the text was read; on #resume, return there */
function useReadingPosition(doc, article, scroller) {
  const { hash } = useLocation()
  useEffect(() => {
    if (!doc) return
    let saved = null
    try { saved = JSON.parse(localStorage.getItem('folio-demo-4') ?? '{}')?.reading?.[doc.key] } catch { /* blocked storage */ }
    if (hash === '#resume' && saved) {
      requestAnimationFrame(() => {
        const el = article.current, box = scroller.current
        if (!el || !box) return
        box.scrollTo({ top: Math.max(0, (el.offsetHeight - box.clientHeight) * (saved.pct / 100)) })
      })
    } else if (!hash) scroller.current?.scrollTo({ top: 0 })
    let t = null
    const onScroll = () => {
      clearTimeout(t)
      t = setTimeout(() => {
        const el = article.current, box = scroller.current
        if (!el || !box) return
        const span = Math.max(1, el.offsetHeight - box.clientHeight)
        saveReading(doc.key, Math.min(1, Math.max(0, box.scrollTop / span)))
      }, 250)
    }
    saveReading(doc.key, saved ? saved.pct / 100 : 0)
    const box = scroller.current
    box?.addEventListener('scroll', onScroll, { passive: true })
    return () => { clearTimeout(t); box?.removeEventListener('scroll', onScroll) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc?.key])
}

export default function FolioDocument() {
  const { collection } = useParams()
  const navigate = useNavigate()
  const id = useParams()['*']
  const doc = findDoc(collection, id)
  const s = useSettings()
  const codeDark = useCodeTheme() === 'dark'
  /* the open original belongs to this document — moving to another document closes it */
  const [opened, setOpened] = useState(null)
  const open = opened && opened.to === doc?.key ? opened.n : null
  const setOpen = (n) => setOpened(n == null ? null : { to: doc.key, n })
  const article = useRef(null)
  const scroller = useRef(null)
  useReadingPosition(doc, article, scroller)
  const book = doc?.book
  /* W4: a text in Icelandic and English — the flags pick the version on the page; the choice holds while you read */
  const [lang, setLang] = useState(null)
  const langs = (doc?.twins ?? []).map((t) => t.lang)
  const shownLang = langs.includes(lang) ? lang : langs[0]
  const shown = (shownLang && docByKey(doc.twins.find((t) => t.lang === shownLang)?.key)) || doc
  const signed = useSignedIn(book?.originals[0] ? urlOf(book.originals[0]) : null)
  const headings = useMemo(() => (doc ? [...bodyOf(doc).matchAll(/^#{1,3}\s+(.+)$/gm)].map((m) => {
    const text = m[1].replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').trim()
    return { text, id: slug(text) }
    /* a heading that repeats is listed once (record's notes repeat some) */
  }).filter((h, n, all) => all.findIndex((x) => x.id === h.id) === n) : []), [doc])

  if (!doc) {
    return (
      <FolioBrowser place="document" crumbs={['No such document']}>
        <div className="flex flex-col gap-4 px-8 pt-8">
          <p className="kol-ui-body text-muted">No such document.</p>
          <Link to="/" className="kol-ui-body text-accent underline">Back to the library</Link>
        </div>
      </FolioBrowser>
    )
  }

  const chapters = book.chapters
  const ebook = chapters.length > 1
  const i = chapters.indexOf(doc)
  const prev = chapters[i - 1]
  const next = chapters[i + 1]
  const shelf = VOLUMES.filter((v) => v.shelf === book.shelf)
  const bi = shelf.indexOf(book)
  const nextBook = !next && shelf[bi + 1]
  const prevBook = !prev && shelf[bi - 1]
  const family = s.family === 'auto' ? (book.mono ? 'mono' : 'sans') : s.family
  /* the text-size setting (16 is the set as drawn) is one factor on the folio markdown set */
  const scale = { '--kol-md-scale': s.size / 16 }
  const meta = <p className="kol-ui-help flex items-center gap-2.5 text-muted">{fmtDate(doc.date) || 'n.d.'}<Flags langs={doc.langs} />{doc.origin && <span>{doc.origin}</span>}</p>
  const toHeading = (id) => document.getElementById(id)?.scrollIntoView({ block: 'start' })

  /* the Rail, turned to the book */
  const rail = (
    <>
      <NavRow icon="arrow-left" label={book.shelfLabel} onClick={() => navigate(`/?shelf=${book.shelf}`)} />
      <div className="flex flex-col gap-0.5 px-2 pb-2 pt-3">
        <p className="kol-ui-title break-words">{book.title}</p>
        <p className="kol-ui-help text-muted">{ebook ? `Chapter ${i + 1} of ${chapters.length}` : doc.kind || book.call}</p>
      </div>
      {ebook
        ? chapters.map((c) => (
          <div key={c.key} className="flex flex-col">
            <NavRow icon="file-text" label={c.chapter} selected={c === doc} onClick={() => navigate(c.href)} />
            {c === doc && headings.map((h) => <TreeRow list size="xs" key={h.id} label={h.text} depth={1} onClick={() => toHeading(h.id)} />)}
          </div>
        ))
        : headings.length
          ? headings.map((h) => <TreeRow list size="xs" key={h.id} label={h.text} onClick={() => toHeading(h.id)} />)
          : <p className="kol-ui-help px-2 text-muted">One piece, no headings.</p>}
    </>
  )

  const actions = (
    <>
      <LangToggle langs={langs} lang={shownLang} onLang={setLang} />
      {book.originals.length > 0 && (signed === 'out'
        ? <Button variant="kolbox" tone="outline" size="lg" onClick={() => { location.href = `${SIGNIN}?next=${encodeURIComponent(location.href)}` }}>Sign in for the originals</Button>
        : <Button variant="kolbox" tone="outline" size="lg" onClick={() => setOpen(0)}>Originals<span className="text-muted">{book.originals.length}</span></Button>)}
      {import.meta.env.DEV && <Button variant="kolbox" tone="primary" size="lg" onClick={() => navigate(`/edit/${doc.collection}/${doc.id}`)}>Edit</Button>}
    </>
  )

  return (
    <FolioBrowser place="document" rail={rail} actions={actions}
      crumbs={[{ label: 'Library', onPress: () => navigate('/') }, { label: book.shelfLabel, onPress: () => navigate(`/?shelf=${book.shelf}`) }, ...(ebook ? [{ label: book.title, onPress: () => navigate(chapters[0].href) }, doc.chapter] : [doc.title])]}>
      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto px-8 max-md:flex-none max-md:overflow-visible max-md:px-4" data-folio-text>
        <article ref={article} className="mx-auto flex w-full max-w-column flex-col pb-16">
          <SectionText eyebrow={ebook ? `${book.title} / ${String(i + 1).padStart(2, '0')}` : `${book.shelfLabel}${doc.kind && doc.kind !== book.shelfLabel ? ` / ${doc.kind}` : ''}`}
            headlineAs="h1" eyebrowClass="kol-ui-section text-muted" headlineClass="kol-reader-chapter" slotClass={{ headline: 'break-words' }}
            headline={ebook ? doc.chapter : doc.title} gap="gap-4" className="pb-8 pt-10">
            {meta}
          </SectionText>

          {doc.format === 'code' ? (
            <CodeBlock header language={prismOf(doc.ext)} code={doc.source} dark={codeDark} />
          ) : doc.format === 'rich' ? (
            /* his own rich-text page (W14), as he set it — its fonts come in with the <link> it was saved with */
            <div data-markdown="folio" style={scale} className="break-words" dangerouslySetInnerHTML={{ __html: doc.source }} />
          ) : doc.format === 'txt' ? (
            <div data-markdown="folio" data-family={family} style={scale} className="break-words"><p className="whitespace-pre-wrap">{doc.source}</p></div>
          ) : (
            <div data-markdown="folio" data-family={family} style={scale} className="flex flex-col break-words">
              <Markdown remarkPlugins={[remarkGfm]} components={MD}>{bodyOf(shown)}</Markdown>
            </div>
          )}

          {tagsOfBook(book).length > 0 && (
            <div className="mt-12 flex flex-col gap-3">
              <span className="kol-ui-section text-muted">Tags</span>
              <span className="flex flex-wrap gap-x-4 gap-y-2">
                {tagsOfBook(book).map((t) => <Link key={t} to={`/?q=${encodeURIComponent(t)}`} className="kol-ui-document text-accent hover:underline">{t}</Link>)}
              </span>
            </div>
          )}
          {relatedOf(book).length > 0 && (
            <div className="mt-12 flex flex-col gap-3">
              <span className="kol-ui-section text-muted">Related</span>
              <span className="flex flex-wrap gap-x-6 gap-y-2">
                {relatedOf(book).map((b) => <Link key={b.id} to={VOLUMES.find((v) => v.id === b.id)?.href ?? b.to} className="kol-ui-document text-accent hover:underline">{b.title}</Link>)}
              </span>
            </div>
          )}
          <div className="mt-12 flex justify-between gap-6 border-t border-border pt-6">
            {(prev || prevBook) ? (
              <Link to={(prev || prevBook).href} className="group flex min-w-0 items-center gap-3">
                <IconLoader name="arrow-left" size={16} />
                <span className="flex min-w-0 flex-col gap-1"><span className="kol-ui-help text-muted">{prev ? 'Previous chapter' : 'Previous on the shelf'}</span><span className="kol-ui-title truncate group-hover:underline">{prev ? prev.chapter : prevBook.title}</span></span>
              </Link>
            ) : <span />}
            {(next || nextBook) && (
              <Link to={(next || nextBook).href} className="group flex min-w-0 items-center gap-3 text-right">
                <span className="flex min-w-0 flex-col items-end gap-1"><span className="kol-ui-help text-muted">{next ? 'Next chapter' : 'Next on the shelf'}</span><span className="kol-ui-title truncate group-hover:underline">{next ? next.chapter : nextBook.title}</span></span>
                <IconLoader name="arrow-right" size={16} />
              </Link>
            )}
          </div>
        </article>
      </div>
      {open != null && <FileQuickLook files={book.originals} index={open} onIndex={setOpen} onClose={() => setOpen(null)} urlOf={urlOf} />}
    </FolioBrowser>
  )
}
