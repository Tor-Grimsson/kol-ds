/* Folio — a chapter of a book (/<collection>/<id>), in folio's kolbox frame (plan-2026-12-06-folio-in-kolbox W3): the
   Rail turns to the book (back to its shelf, the book's name, its chapters with the open one's headings under it), the
   top bar carries the path and the book's actions (language, originals, edit), the text is one centred column on the
   `folio` markdown set and scrolls inside the frame. The old three columns are in _local/retired/162-folio-in-kolbox/w1/. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Button, FileQuickLook, CodeBlock, NavRow, Tag } from '@kolkrabbi/kol-component'
import { MarkdownBody, headingId as slug } from '@kolkrabbi/kol-framework'
import { ReaderPage } from '@kolkrabbi/kol-shell'
import { VOLUMES, findDoc, bodyOf, urlOf, docByKey } from './shelf.js'
import { fmtDate, relatedOf, tagsOfBook } from './library.js'
import { Flags, LangToggle } from './Chrome.jsx'
import FolioBrowser from './Browser.jsx'
import MarkdownBrandBook from './MarkdownBrandBook.jsx'
import { isBrandBook } from './brandBook.js'
import { prismOf } from './Fence.jsx'
import { useSettings, saveReading } from './settings.js'
import { client } from './client.js'

/* read at use, not at load (see Media.jsx) */
const SIGNIN = () => client()?.read('signin')
const TIMELINE = () => client()?.read('timeline') ?? []
/* THE TEXT IS KOL'S (plan-2026-12-09-folio-cards 5.3): kol-framework's MarkdownBody on the `folio` set draws every block;
   folio's own map is in _local/retired/178-folio-markdown-map/. A link into the library stays in Folio: the same
   document at Folio's address */
const LINK = 'text-surface-on-primary underline decoration-1 underline-offset-2 hover:decoration-2'
const libraryLink = ({ href, children }) => (href.startsWith('/') ? <Link to={href.replace(/^\/library\/(?=[^/]+\/)/, '/')} className={LINK}>{children}</Link> : undefined)

/* the record a document is (library.js DATED → the Records timeline row) */
const recordOf = (title) => TIMELINE().find((r) => r.title === title)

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
          <p className="kol-ui-body text-oq-64">No such document.</p>
          <Link to="/" className="kol-ui-body text-surface-on-primary underline">Back to the library</Link>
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
  /* a book reads as it was set (the Typeface choice left, his ruling 2026-12-09) */
  const family = book.mono ? 'mono' : 'sans'
  /* the text-size setting (16 is the set as drawn) is one factor on the folio markdown set */
  const meta = <p className="kol-ui-help flex items-center gap-2.5 text-oq-64">{fmtDate(doc.date) || 'n.d.'}<Flags langs={doc.langs} />{doc.origin && <span>{doc.origin}</span>}</p>
  const toHeading = (id) => document.getElementById(id)?.scrollIntoView({ block: 'start' })

  /* the Rail, turned to the book */
  const rail = (
    <>
      <NavRow icon="chevron-left" label={book.shelfLabel} onClick={() => navigate(`/?shelf=${book.shelf}`)} />
      <div className="flex flex-col gap-0.5 px-2 pb-2 pt-3">
        <p className="kol-ui-title break-words">{book.title}</p>
        <p className="kol-ui-help text-oq-64">{ebook ? `Chapter ${i + 1} of ${chapters.length}` : doc.kind || book.call}</p>
      </div>
      {ebook && chapters.map((c) => <NavRow key={c.key} icon="file-text" label={c.chapter} selected={c === doc} onClick={() => navigate(c.href)} />)}
    </>
  )

  const tags = tagsOfBook(book)
  const related = relatedOf(book)

  const actions = (
    <>
      <LangToggle langs={langs} lang={shownLang} onLang={setLang} />
      {book.originals.length > 0 && (signed === 'out'
        ? <Button tone="outline" size="sm" onClick={() => { location.href = `${SIGNIN()}?next=${encodeURIComponent(location.href)}` }}>Sign in for the originals</Button>
        : <Button tone="outline" size="sm" onClick={() => setOpen(0)}>Originals<span className="text-oq-64">{book.originals.length}</span></Button>)}
      <Button tone="outline" size="sm" iconLeft="file-text" onClick={() => navigate(`/print?doc=${doc.collection}/${doc.id}`)}>Print</Button>
      {import.meta.env.DEV && <Button tone="primary" size="sm" onClick={() => navigate(`/edit/${doc.collection}/${doc.id}`)}>Edit</Button>}
    </>
  )

  return (
    <FolioBrowser place="document" rail={rail} actions={actions}
      crumbs={[{ label: 'Library', onPress: () => navigate('/') }, { label: book.shelfLabel, onPress: () => navigate(`/?shelf=${book.shelf}`) }, ...(ebook ? [{ label: book.title, onPress: () => navigate(chapters[0].href) }, doc.chapter] : [doc.title])]}>
      {/* THE READER IS KOL'S (plan-2026-12-08-ds-owns-the-ui 3.5; his "folio reader is out, and rather use docs from fxr"): the
          reading page part in the `docs` style. Folio hands it the document and keeps its engine: which book, which chapter,
          the languages, the originals */}
      <ReaderPage variant="docs" scrollRef={scroller} articleRef={article} linkComponent={Link}
        eyebrow={ebook ? `${book.title} / ${String(i + 1).padStart(2, '0')}` : `${book.shelfLabel}${doc.kind && doc.kind !== book.shelfLabel ? ` / ${doc.kind}` : ''}`}
        title={ebook ? doc.chapter : doc.title} meta={meta}
        toc={headings.map((h) => ({ id: h.id, label: h.text }))} onHeading={toHeading}
        prev={(prev || prevBook) && { label: prev ? 'Previous chapter' : 'Previous on the shelf', title: prev ? prev.chapter : prevBook.title, href: (prev || prevBook).href }}
        next={(next || nextBook) && { label: next ? 'Next chapter' : 'Next on the shelf', title: next ? next.chapter : nextBook.title, href: (next || nextBook).href }}
        aside={(tags.length > 0 || related.length > 0) && (
          <>
            {tags.length > 0 && (
              <>
                <p className="kol-ui-help px-2 pb-1 pt-4 text-oq-64">Tags</p>
                <span className="flex flex-wrap gap-2 px-2">
                  {tags.map((t) => <Tag key={t} variant="secondary" size="sm" onClick={() => navigate(`/?q=${encodeURIComponent(t)}`)}>{t}</Tag>)}
                </span>
              </>
            )}
            {related.length > 0 && (
              <>
                <p className="kol-ui-help px-2 pb-1 pt-4 text-oq-64">Related</p>
                {related.map((b) => <NavRow key={b.id} icon="file-text" label={b.title} onClick={() => navigate(VOLUMES.find((v) => v.id === b.id)?.href ?? b.to)} />)}
              </>
            )}
          </>
        )}>
        {doc.format === 'code' ? (
          <CodeBlock language={prismOf(doc.ext)} code={doc.source} />
        ) : doc.format === 'rich' ? (
          /* his own rich-text page (W14), as he set it — its fonts come in with the <link> it was saved with */
          <div data-markdown="docs" className="break-words" dangerouslySetInnerHTML={{ __html: doc.source }} />
        ) : doc.format === 'txt' ? (
          <div data-markdown="docs" data-family={family} className="break-words"><p className="whitespace-pre-wrap">{doc.source}</p></div>
        ) : isBrandBook(shown.source) ? (
          /* a brand book (FolioBrandBookMode): its ramps, images and type tables drawn as swatches, grids and specimens */
          <MarkdownBrandBook source={bodyOf(shown)} data-family={family} renderLink={libraryLink} />
        ) : (
          <MarkdownBody variant="docs" source={bodyOf(shown)} data-family={family} renderLink={libraryLink} />
        )}
      </ReaderPage>
      {open != null && <FileQuickLook files={book.originals} index={open} onIndex={setOpen} onClose={() => setOpen(null)} urlOf={urlOf} />}
    </FolioBrowser>
  )
}
