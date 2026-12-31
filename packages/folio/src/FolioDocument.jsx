import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Button, CodeBlock, DocsToc, LabeledControlSection, MediaViewer, NavRow, Progress, Rail, RailHeader, Tag, ToggleGroup, useScrollSpy } from '@kolkrabbi/kol-component'
import { headingId as slug } from '@kolkrabbi/kol-framework'
import { BrowserTopBar, ReaderPage } from '@kolkrabbi/kol-shell'
import { VOLUMES, findDoc, bodyOf, urlOf, docByKey } from './shelf.js'
import { fmtDate, tagsOfBook } from './library.js'
import { Flags, LangToggle } from './Chrome.jsx'
import FolioBrowser from './Browser.jsx'
import { FolioDocumentPhone } from './FolioPhone.jsx'
import { useNarrow } from './Shell.jsx'
import MarkdownBrandBook from './MarkdownBrandBook.jsx'
import { inkDrawings, splitDrawings } from './drawing.js'
import { DrawnMarkdown, useDrawingInk } from './WriterReader.jsx'
import { isBrandBook } from './brandBook.js'
import { prismOf } from './Fence.jsx'
import { setSettings, useSettings, saveReading } from './settings.js'
import { client } from './client.js'
import { printConfig } from './features.js'
import { Jacket } from './parts.jsx'
import { crossRefs } from './related.js'

const SIGNIN = () => client()?.read('signin')
const LINK = 'text-surface-on-primary underline decoration-1 underline-offset-2 hover:decoration-2'
const libraryLink = ({ href, children }) => (href.startsWith('/') ? <Link to={href.replace(/^\/library\/(?=[^/]+\/)/, '/')} className={LINK}>{children}</Link> : undefined)
const pad = (n) => String(n).padStart(2, '0')
const HIGHLIGHT = 'kol-folio-highlight'
const NONE = []
const READERS = [{ value: 'ebook', label: 'Ebook' }, { value: 'article', label: 'Article' }]

const plain = (md = '') => splitDrawings(md.replace(/^---\n[\s\S]*?\n---\n?/, '')).text.replace(/!\[[^\]\n]*\]\[drawing-[\w-]+\]/g, '').replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/!?\[\[[^\]]*\]\]/g, '').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`>#|]/g, '').replace(/\s+/g, ' ').trim()
const minutesOf = (docs) => Math.max(1, Math.round(docs.reduce((n, d) => n + plain(d.source).split(' ').length, 0) / 220))
const firstSentence = (text) => /^.*?[.!?](?=\s|$)/.exec(text)?.[0] ?? text
const frontOf = (source = '', field) => new RegExp(`^${field}:\\s*"?(.*?)"?\\s*$`, 'm').exec(/^---\n([\s\S]*?)\n---/.exec(source)?.[1] ?? '')?.[1]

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

function useReadingPosition(doc, article, scroller, narrow) {
  const { hash } = useLocation()
  useEffect(() => {
    if (!doc) return
    let saved = null
    try { saved = JSON.parse(localStorage.getItem('folio-demo-4') ?? '{}')?.reading?.[doc.key] } catch {   }
    if (saved && (!hash || hash === '#resume')) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const el = article.current, box = scroller.current
        if (!el || !box) return
        box.scrollTo({ top: Math.max(0, (box.scrollHeight - box.clientHeight) * (saved.pct / 100)) })
      }))
    } else if (!hash) scroller.current?.scrollTo({ top: 0 })
    let t = null
    const onScroll = () => {
      clearTimeout(t)
      t = setTimeout(() => {
        const box = scroller.current
        if (!box) return
        const span = Math.max(1, box.scrollHeight - box.clientHeight)
        saveReading(doc.key, Math.min(1, Math.max(0, box.scrollTop / span)))
      }, 250)
    }
    saveReading(doc.key, saved ? saved.pct / 100 : 0)
    const box = scroller.current
    box?.addEventListener('scroll', onScroll, { passive: true })
    return () => { clearTimeout(t); box?.removeEventListener('scroll', onScroll) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc?.key, narrow])
}

function rangeOf(root, text) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []
  let all = ''
  for (let n = walker.nextNode(); n; n = walker.nextNode()) { nodes.push([n, all.length]); all += n.data }
  const at = all.indexOf(text)
  if (at < 0) return null
  const point = (i) => { const [node, start] = nodes.findLast(([, s]) => s <= i); return [node, i - start] }
  const range = document.createRange()
  range.setStart(...point(at))
  range.setEnd(...point(at + text.length))
  return range
}

function useHighlights(doc, textRef) {
  const { highlights = {} } = useSettings()
  const list = (doc && highlights[doc.key]) || NONE
  const [painted, setPainted] = useState(0)
  const [picked, setPicked] = useState(null)
  useEffect(() => {
    const root = textRef.current
    if (!root || typeof CSS === 'undefined' || !CSS.highlights) return
    const paint = () => {
      const ranges = list.map((h) => rangeOf(root, h.text)).filter(Boolean)
      CSS.highlights.set(HIGHLIGHT, new Highlight(...ranges))
      setPainted(ranges.length)
    }
    paint()
    const watch = new MutationObserver(paint)
    watch.observe(root, { subtree: true, childList: true, characterData: true })
    return () => { watch.disconnect(); CSS.highlights.delete(HIGHLIGHT) }
  }, [list, textRef])
  useEffect(() => {
    const onUp = (e) => {
      if (e.target.closest?.('[data-highlight-control]')) return
      const sel = getSelection()
      const text = sel?.toString().trim()
      if (!text || !textRef.current?.contains(sel.anchorNode)) return setPicked(null)
      const box = sel.getRangeAt(0).getBoundingClientRect()
      setPicked({ text, x: box.left + box.width / 2, y: box.top })
    }
    addEventListener('mouseup', onUp)
    return () => removeEventListener('mouseup', onUp)
  }, [textRef])
  const save = (patch) => setSettings((s) => ({ highlights: { ...s.highlights, [doc.key]: patch(s.highlights?.[doc.key] ?? []) } }))
  return {
    list, painted, picked,
    add: () => { save((l) => [...l, { text: picked.text, at: Date.now() }]); setPicked(null); getSelection()?.removeAllRanges() },
    remove: (i) => save((l) => l.filter((_, n) => n !== i)),
  }
}

const Label = ({ children, className = '' }) => <p className={`kol-ui-help uppercase tracking-wide text-oq-64 ${className}`.trim()}>{children}</p>

function Related({ book }) {
  const books = crossRefs(book)
  if (!books.length) return null
  return (
    <section data-part="related" className="mt-16 flex flex-col gap-6 border-t border-folio-rule pt-8">
      <h2><span className="kol-reader-section block">Stay a little longer</span></h2>
      <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
        {books.map((b) => (
          <Link key={b.id} to={b.href} data-related={b.href} className="group flex min-w-0 items-start gap-5 border-t border-folio-rule pt-5 no-underline">
            <Jacket book={b} width={96} />
            <span className="flex min-w-0 flex-1 flex-col gap-2">
              <span className="kol-ui-help uppercase tracking-wide text-oq-64">{b.shelfLabel} / {minutesOf(b.chapters)} MIN</span>
              <span className="kol-reader-book group-hover:underline">{b.title}</span>
              <span className="kol-ui-body line-clamp-2 text-oq-64">{firstSentence(plain(bodyOf(b.chapters[0])))}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function Originals({ book, signed, onOpen }) {
  if (!book.originals.length) return null
  return (
    <div data-part="ebook-originals" className="flex flex-col gap-1 border-t border-folio-rule pt-4">
      <Label className="px-2 pb-1">Originals</Label>
      {signed === 'out'
        ? <Button variant="outline" size="xs" onClick={() => { location.href = `${SIGNIN()}?next=${encodeURIComponent(location.href)}` }}>Sign in for the originals</Button>
        : book.originals.map((f, n) => <NavRow key={f.key} icon="file-text" label={f.name ?? f.key.split('/').pop()} onClick={() => onOpen(n)} />)}
    </div>
  )
}

/**
 * FolioDocument: A document at `/<collection>/<id>`, in one of his two readers, both in the `docs` text style (docs/documentation/09-apps/01-folio/10-design-reference.md):
 * a book of two or more chapters opens in the ebook reader (Contents and progress on the left, the chapter, the cover, reading
 * notes and Originals on the right), a document of one chapter in the article reader; the switch in the top bar changes it, kept for each book (headline, lede, byline, lead
 * image, "In this article" on the left, "The idea in brief" on the right). Both end on its cross references.
 */
export default function FolioDocument() {
  const { collection } = useParams()
  const navigate = useNavigate()
  const id = useParams()['*']
  const doc = findDoc(collection, id)
  const { starred } = useSettings()
  const [opened, setOpened] = useState(null)
  const open = opened && opened.to === doc?.key ? opened.n : null
  const setOpen = (n) => setOpened(n == null ? null : { to: doc.key, n })
  const article = useRef(null)
  const scroller = useRef(null)
  const textRef = useRef(null)
  const narrow = useNarrow()
  useReadingPosition(doc, article, scroller, narrow)
  const { reading, reader } = useSettings()
  const ink = useDrawingInk()
  const book = doc?.book
  const ebook = (reader?.[book?.id] ?? ((book?.chapters.length ?? 0) > 1 ? 'ebook' : 'article')) === 'ebook'
  const pickReader = (v) => setSettings((s) => ({ reader: { ...s.reader, [book.id]: v } }))
  const marks = useHighlights(ebook ? doc : null, textRef)
  const [lang, setLang] = useState(null)
  const [copied, setCopied] = useState(false)
  const langs = (doc?.twins ?? []).map((t) => t.lang)
  const shownLang = langs.includes(lang) ? lang : langs[0]
  const shown = (shownLang && docByKey(doc.twins.find((t) => t.lang === shownLang)?.key)) || doc
  const signed = useSignedIn(book?.originals[0] ? urlOf(book.originals[0]) : null)
  const headings = useMemo(() => (doc ? [...bodyOf(doc).matchAll(/^#{1,3}\s+(.+)$/gm)].map((m) => {
    const text = m[1].replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').trim()
    return { text, id: slug(text) }
  }).filter((h, n, all) => all.findIndex((x) => x.id === h.id) === n) : []), [doc])
  const lit = useScrollSpy(headings.map((h) => h.id), { root: '[data-reader-text]' })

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
  const i = chapters.indexOf(doc)
  const prev = chapters[i - 1]
  const next = chapters[i + 1]
  const shelf = VOLUMES.filter((v) => v.shelf === book.shelf)
  const bi = shelf.indexOf(book)
  const nextBook = !next && shelf[bi + 1]
  const prevBook = !prev && shelf[bi - 1]
  const family = book.mono ? 'mono' : 'sans'
  const toHeading = (hid) => document.getElementById(hid)?.scrollIntoView({ block: 'start' })
  const tags = tagsOfBook(book)
  const here = reading?.[doc.key]?.pct ?? 0
  const through = Math.round(((i + here / 100) / chapters.length) * 100)

  const source = bodyOf(shown)
  const blocks = source.trim().split(/\n\s*\n/)
  const ledeBlock = !ebook && blocks.length > 1 && !/^(#|\||```|!|\s*[-*] |\s*\d+\. )/.test(blocks[0]) ? blocks[0] : null
  const lede = frontOf(shown.source, 'description') ?? (ledeBlock ? plain(ledeBlock) : null)
  const text = ledeBlock && !frontOf(shown.source, 'description') ? blocks.slice(1).join('\n\n') : source
  const textPart = ebook ? `ebook-text${marks.painted ? ' ebook-highlights' : ''}` : 'article-text'
  const body = doc.format === 'code' ? <div data-part={textPart} ref={textRef}><CodeBlock language={prismOf(doc.ext)} code={doc.source} /></div>
    : doc.format === 'rich' ? <div data-part={textPart} ref={textRef} data-markdown="docs" className="break-words" dangerouslySetInnerHTML={{ __html: inkDrawings(doc.source, ink) }} />
      : doc.format === 'txt' ? <div data-part={textPart} ref={textRef} data-markdown="docs" data-family={family} className="break-words"><p className="whitespace-pre-wrap">{doc.source}</p></div>
        : isBrandBook(shown.source) ? <div data-part={textPart} ref={textRef}><MarkdownBrandBook source={source} data-family={family} renderLink={libraryLink} /></div>
          : <div data-part={textPart} ref={textRef}><DrawnMarkdown source={text} data-family={family} renderLink={libraryLink} /></div>

  const signIn = () => { location.href = `${SIGNIN()}?next=${encodeURIComponent(location.href)}` }
  const save = () => setSettings((s) => ({ starred: { ...s.starred, [book.id]: !s.starred?.[book.id] } }))
  const copyLink = () => { navigator.clipboard?.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1500) }
  const actions = (
    <>
      <LangToggle langs={langs} lang={shownLang} onLang={setLang} />
      <ToggleGroup ariaLabel="Reader" value={ebook ? 'ebook' : 'article'} onChange={pickReader} options={READERS} />
      {!ebook && book.originals.length > 0 && (signed === 'out'
        ? <Button variant="outline" size="xs" onClick={signIn}>Sign in for the originals</Button>
        : <Button variant="outline" size="xs" onClick={() => setOpen(0)}>Originals<span className="text-oq-64">{book.originals.length}</span></Button>)}
      <Button variant="outline" size="xs" iconLeft="file-text" onClick={() => navigate(`/print?doc=${doc.collection}/${doc.id}`)}>Print</Button>
      {import.meta.env.DEV && <Button variant="accent" size="xs" onClick={() => navigate(`/edit/${doc.collection}/${doc.id}`, { state: { edit: true } })}>Edit</Button>}
    </>
  )

  const back = <NavRow size="xs" icon="chevron-left" label={book.shelfLabel} onClick={() => navigate(`/?shelf=${book.shelf}`)} />
  const number = (n) => <span className="kol-ui-help w-4 shrink-0 tabular-nums">{pad(n + 1)}</span>
  const rail = (
    <Rail mode="docked" side="left" aria-label="Book"
      header={<RailHeader docked size="sm" title={ebook ? <span data-part="ebook-book">{book.title}</span> : doc.title}
        subtitle={<><span className="block truncate">IN YOUR LIBRARY / {book.shelfLabel}</span><span className="block truncate">{book.call}</span></>} />}>
      <LabeledControlSection variant="editor">{back}</LabeledControlSection>
      {ebook ? (
        <>
          <div data-part="ebook-contents">
            <LabeledControlSection variant="editor" label="Contents" collapsible end={<span className="kol-ui-help pr-2 tabular-nums text-oq-64">{pad(chapters.length)}</span>}>
              <div>{chapters.map((c, n) => <NavRow key={c.key} size="xs" icon={number(n)} label={c.chapter} selected={c === doc} onClick={() => navigate(c.href)} />)}</div>
            </LabeledControlSection>
          </div>
          <div data-part="ebook-progress">
            <LabeledControlSection variant="editor" label="Through the book" end={<span className="kol-ui-help pr-2 tabular-nums text-surface-on-primary">{through}%</span>}>
              <div className="flex flex-col gap-2 pr-2">
                <Progress value={through} ariaLabel="Through the book" />
                <p data-part="ebook-saved" className="kol-ui-help text-oq-64">Reading position saved</p>
              </div>
            </LabeledControlSection>
          </div>
        </>
      ) : (
        <nav data-part="article-contents" aria-label="In this article">
          <LabeledControlSection variant="editor" label="IN THIS ARTICLE" collapsible>
            {headings.length > 0 && <div>{headings.map((h, n) => (
              <NavRow key={h.id} size="xs" icon={number(n)} label={<span data-heading={h.id}>{h.text}</span>} selected={lit === h.id} onClick={() => toHeading(h.id)} />
            ))}</div>}
          </LabeledControlSection>
          <LabeledControlSection variant="editor">
            <Button variant={starred?.[book.id] ? 'accent' : 'secondary'} size="sm" iconLeft="bookmark" className="mr-2 justify-start"
              onClick={save}>Save to my library</Button>
            <Button variant="outline" size="sm" iconLeft={copied ? 'check' : 'link'} className="mr-2 justify-start"
              onClick={copyLink}>Copy article link</Button>
          </LabeledControlSection>
        </nav>
      )}
    </Rail>
  )

  const aside = ebook ? (
    <div className="flex flex-col gap-4 px-2 pt-4">
      <div data-part="ebook-cover"><Jacket book={book} width={200} /></div>
      <div data-part="ebook-notes" className="flex flex-col gap-3 border-t border-folio-rule pt-4">
        <Label>Reading notes</Label>
        {marks.list.map((h, n) => (
          <div key={h.at} id={`note-${n + 1}`} className="flex flex-col gap-1">
            <p className="kol-ui-help uppercase tracking-wide text-accent-primary">{pad(n + 1)} / READING NOTE</p>
            <p className="kol-ui-body text-oq-80">{h.text}</p>
            <p className="kol-ui-help flex items-center justify-between text-oq-64">Your highlight<Button variant="ghost" size="xs" iconOnly="x" aria-label="Remove the highlight" onClick={() => marks.remove(n)} /></p>
          </div>
        ))}
      </div>
      <Originals book={book} signed={signed} onOpen={setOpen} />
      {tags.length > 0 && (
        <div className="flex flex-col gap-2 border-t border-folio-rule pt-4">
          <Label>Tags</Label>
          <span className="flex flex-wrap gap-2">{tags.map((t) => <Tag key={t} variant="secondary" size="sm" onClick={() => navigate(`/?q=${encodeURIComponent(t)}`)}>{t}</Tag>)}</span>
        </div>
      )}
    </div>
  ) : (
    <div data-part="article-brief" className="flex flex-col gap-3 px-2 pt-4">
      <Label>The idea in brief</Label>
      <p className="kol-reader-book">{firstSentence(lede ?? plain(text))}</p>
      <p className="kol-ui-help text-oq-64">{book.call}</p>
      {tags.length > 0 && <span className="flex flex-wrap gap-2 border-t border-folio-rule pt-3">{tags.map((t) => <Tag key={t} variant="secondary" size="sm" onClick={() => navigate(`/?q=${encodeURIComponent(t)}`)}>{t}</Tag>)}</span>}
    </div>
  )

  const unnamed = !ebook && doc.title === 'Untitled' && !/^#+\s+Untitled\s*$|<h\d[^>]*>\s*Untitled\s*</m.test(doc.source ?? '')
  const image = /!\[([^\]]*)\]\(([^)\s]+)\)/.exec(text)
  const lead = !ebook && (
    <figure data-part="article-lead" className="m-0 mb-8 flex flex-col gap-3">
      {image
        ? <img src={image[2]} alt={image[1]} className="block max-h-[420px] w-full object-cover" />
        : (
          <div aria-hidden data-density="desk" className="relative h-[280px] overflow-hidden" style={{ background: book.colours?.bg ?? book.bg, color: book.colours?.ink ?? book.ink }}>
            {[0.18, 0.48, 0.78].map((t) => <div key={t} className="absolute inset-x-0 h-[14%]" style={{ top: `${t * 100}%`, background: book.colours?.paper }} />)}
            <div className="absolute right-[12%] top-[10%] size-[60%] rounded-full blur-2xl" style={{ background: book.colours?.field }} />
            <p className="kol-ui-help absolute left-6 top-5 uppercase tracking-wide">{book.shelfLabel} / {book.code}</p>
            <p className="absolute left-6 top-[38%] max-w-[60%]"><span className="kol-reader-figure block">{unnamed ? '' : book.coverTitle ?? book.title}</span></p>
          </div>
        )}
      <figcaption className="kol-ui-help flex justify-between gap-6 text-oq-64"><span>Fig. 01{image?.[1] || !unnamed ? `: ${image?.[1] || book.title}` : ''}</span><span>{book.shelfLabel} / {book.call}</span></figcaption>
    </figure>
  )

  const footnotes = ebook && marks.list.length > 0 && ((view) => (
    <ol data-part="ebook-footnotes" className="kol-ui-help m-0 mt-8 flex list-none flex-col gap-2 border-t border-folio-rule p-0 pt-4 text-oq-64">
      {marks.list.map((h, n) => (
        <li key={h.at}><b className="max-md:[font-weight:var(--kol-phone-weight-strong)]">{n + 1}.</b> {h.text} <button type="button" className="text-accent-primary underline" onClick={() => view(n)}>View in highlights ↗</button></li>
      ))}
    </ol>
  ))

  const eyebrow = ebook
    ? <span data-part="ebook-label" className="flex justify-between gap-4"><span>{book.title} / {pad(i + 1)}</span><span className="tabular-nums">{i + 1} / {chapters.length}</span></span>
    : `${book.shelfLabel}${doc.kind && doc.kind !== book.shelfLabel ? ` / ${doc.kind}` : ''}`
  const title = !unnamed && <span data-part={ebook ? 'ebook-title' : 'article-headline'}>{ebook ? doc.chapter : doc.title}</span>
  const ledeLine = !ebook && lede && <span data-part="article-lede">{lede}</span>
  const meta = ebook
    ? <p className="kol-ui-help flex items-center gap-2.5 text-oq-64">{fmtDate(doc.date) || 'n.d.'}<Flags langs={doc.langs} />{doc.origin && <span>{doc.origin}</span>}</p>
    : (
      <div data-part="article-byline" className="kol-ui-help flex flex-col gap-1 text-oq-64">
        <span className="text-surface-on-primary">By {frontOf(doc.source, 'author') ?? printConfig().studio?.designer ?? book.shelfLabel}</span>
        <span className="inline-flex flex-wrap items-center gap-x-3">{fmtDate(doc.date) || 'n.d.'}<span>{minutesOf([doc])} min read</span><Flags langs={doc.langs} />{doc.origin && <span>{doc.origin}</span>}</span>
      </div>
    )
  const before = (prev || prevBook) && { label: <span data-part="ebook-prevnext article-prevnext">{prev ? 'Previous chapter' : 'Previous on the shelf'}</span>, title: prev ? prev.chapter : prevBook.title, href: (prev || prevBook).href }
  const after = (next || nextBook) && { label: <span data-part="ebook-prevnext article-prevnext">{next ? 'Next chapter' : 'Next on the shelf'}</span>, title: next ? next.chapter : nextBook.title, href: (next || nextBook).href }
  const viewer = open != null && <MediaViewer variant="window" files={book.originals} index={open} onIndex={setOpen} onClose={() => setOpen(null)} urlOf={urlOf} />

  if (narrow) {
    return (
      <FolioDocumentPhone key={doc.key} book={book} doc={doc} ebook={ebook} scroller={scroller} eyebrow={eyebrow} title={title} lede={ledeLine} meta={meta}
        langs={langs.length > 1 && <LangToggle langs={langs} lang={shownLang} onLang={setLang} />} lead={lead} body={body} footnotes={footnotes} related={crossRefs(book)} prev={before} next={after}
        headings={headings} onHeading={toHeading} through={through} notes={marks.list} onRemoveNote={marks.remove} tags={tags}
        originals={signed === 'out' && book.originals.length ? [{ icon: 'log-in', label: 'Sign in for the originals', onClick: signIn }] : book.originals.map((f, n) => ({ icon: 'file-text', label: f.name ?? f.key.split('/').pop(), onClick: () => setOpen(n) }))}
        more={[
          READERS.map(({ value, label }) => ({ label, checked: (value === 'ebook') === ebook, run: () => pickReader(value) })),
          [{ label: 'Save to my library', icon: 'bookmark', checked: !!starred?.[book.id], run: save }, { label: 'Copy article link', icon: 'link', run: copyLink }],
          [{ label: 'Print', icon: 'file-text', run: () => navigate(`/print?doc=${doc.collection}/${doc.id}`) }, ...(import.meta.env.DEV ? [{ label: 'Edit', icon: 'edit', run: () => navigate(`/edit/${doc.collection}/${doc.id}`, { state: { edit: true } }) }] : [])],
        ]}>
        {viewer}
      </FolioDocumentPhone>
    )
  }

  return (
    <FolioBrowser place="document" rail={rail} bar={false}>
      <ReaderPage ground={false} variant="docs" scrollRef={scroller} articleRef={article} linkComponent={Link}
        top={<BrowserTopBar actions={actions}
          crumbs={[{ label: 'Library', onPress: () => navigate('/') }, { label: book.shelfLabel, onPress: () => navigate(`/?shelf=${book.shelf}`) }, ...(ebook ? [{ label: book.title, onPress: () => navigate(chapters[0].href) }, doc.chapter] : unnamed ? [] : [doc.title])]} />}
        eyebrow={eyebrow} title={title} lede={ledeLine} meta={meta}
        toc={[]} aside={aside} prev={before} next={after}>
        {lead}
        {body}
        {footnotes && footnotes((n) => document.getElementById(`note-${n + 1}`)?.scrollIntoView({ block: 'center' }))}
        <Related book={book} />
      </ReaderPage>
      {ebook && headings.length > 1 && (
        <div data-part="ebook-toc-rail" className="contents">
          <DocsToc variant="rail" toc={headings.map((h) => ({ id: h.id, label: h.text }))} root="[data-reader-text]" onNavigate={(e) => { e.preventDefault(); toHeading(e.currentTarget.getAttribute('href').slice(1)) }} className="right-(--kol-folio-rail-right-w)! max-xl:hidden" />
        </div>
      )}
      {marks.picked && (
        <div data-highlight-control className="fixed z-50 -translate-x-1/2 -translate-y-full pb-2" style={{ left: marks.picked.x, top: marks.picked.y }}>
          <Button variant="primary" size="xs" onClick={marks.add}>Highlight</Button>
        </div>
      )}
      {viewer}
    </FolioBrowser>
  )
}
