import { Fragment, useEffect, useRef, useState } from 'react'
import { Button, ButtonSplit, CodeBlock, Menu, Table, TabsRow } from '@kolkrabbi/kol-component'
import { MarkdownBody } from '@kolkrabbi/kol-framework'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { HeadingLink } from '@kolkrabbi/kol-workshop'
import { groupOf, hrefOfName, neighboursOf, slugOf } from './catalog.js'
import PreviewBar, { codeAt, pickedOf } from './PreviewBar.jsx'
import { drawnIn, installOf, markdownOf, pageOf, tiesOf } from './content.js'

/** Words with `code` in them. */
const inline = (text) => text.split('`').map((t, i) => (i % 2 ? <code key={i} className="kol-doc-code-inline">{t}</code> : t))

const COLUMNS = [
  { header: 'Prop', accessor: 'prop', render: (r) => <code>{r.prop}</code> },
  { header: 'Type', accessor: 'type', wrap: true, render: (r) => <code className="box-decoration-clone whitespace-normal">{r.type.replace(/\s*\|\s*/g, ' | ')}</code> },
  { header: 'Default', accessor: 'def', render: (r) => (r.def ? <code>{r.def}</code> : null) },
  { header: 'What it does', accessor: 'desc', wrap: true, render: (r) => inline(r.desc) },
]

/** A part of the page that a key shows and hides: F the card of ties, Y the frontmatter as written. Escape hides it.
 *  Nothing on the page says so. */
function useKey(key) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable]')) return
      if (e.key === 'Escape') setShown(false)
      else if (e.key.toLowerCase() === key) setShown((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [key])
  return shown
}

const FOLD = 8

/** One row of the card: a name with a page is a link to it, any other name is plain text. A long row folds. */
function TieRow({ label, names }) {
  const [open, setOpen] = useState(false)
  const shown = open ? names : names.slice(0, FOLD)
  return (
    <>
      <dt className="kol-ui-body text-meta">{label}</dt>
      <dd className="kol-ui-body m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-body">
        {shown.map((n) => {
          const href = hrefOfName(n)
          return href ? <RouterLink key={n} to={href} className="text-emphasis underline-offset-4 hover:underline">{n}</RouterLink> : <span key={n}>{n}</span>
        })}
        {names.length > FOLD && <Button variant="text" iconLeft="chevron-down" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Show less' : `${names.length - FOLD} more`}</Button>}
      </dd>
    </>
  )
}

/** What the page is tied to, shown on F. */
function Ties({ name }) {
  return (
    <dl className="m-0 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-6 gap-y-3 rounded-[var(--kol-radius-12)] bg-[var(--kol-ui-field)] p-6">
      {tiesOf(name, groupOf(name)).map(([label, names]) => <TieRow key={label} label={label} names={names} />)}
    </dl>
  )
}

/** Copy Page with its other copies, and the pages before and after this one. */
function PageActions({ page }) {
  const { pathname } = useLocation()
  const go = useNavigate()
  const split = useRef(null)
  const [menu, setMenu] = useState(false)
  const [copied, setCopied] = useState(false)
  const { prev, next } = neighboursOf(pathname)
  const copy = (text) => navigator.clipboard.writeText(text).then(() => setCopied(true), () => {})
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])
  return (
    <div className="flex items-center gap-2">
      <span ref={split} className="inline-flex">
        <ButtonSplit variant="primary" size="md" iconLeft={copied ? 'check' : 'copy'} onClick={() => copy(markdownOf(page))}
          onMenu={() => setMenu((o) => !o)} menuOpen={menu} menuLabel="More to copy" menuTooltip={false}>Copy Page</ButtonSplit>
        <Menu aria-label="More to copy" anchor={split} placement="bottom-start" open={menu} onOpenChange={setMenu}
          onSelect={(row) => { row.run ? row.run() : copy(row.text()); setMenu(false) }}
          groups={[[
            { label: 'View as Markdown', run: () => window.open(URL.createObjectURL(new Blob([markdownOf(page)], { type: 'text/plain;charset=utf-8' })), '_blank') },
            { label: 'Copy link', text: () => window.location.href },
            { label: 'Copy install command', text: () => installOf(page) },
          ]]} />
      </span>
      <Button variant="primary" size="md" iconOnly="arrow-left" aria-label={prev ? `Previous: ${prev.name}` : 'Previous'} disabled={!prev} onClick={() => go(prev.href)} />
      <Button variant="primary" size="md" iconOnly="arrow-right" aria-label={next ? `Next: ${next.name}` : 'Next'} disabled={!next} onClick={() => go(next.href)} />
    </div>
  )
}

const CODE_LINES = 4
const CODE_MAX = 288
const CODE_TABS = [{ id: 'usage', label: 'Usage' }, { id: 'source', label: 'Source' }]

/** The part live, its code under it: the first lines fade out until View Code slides them open, then they scroll.
 *  Usage is the example, Source the package file of the part it shows, with its path and the parts it draws over it.
 *  The preview is the example's `height`, 288, 384 or 480, and nothing that opens in it changes that; a part taller than 480 scrolls in it.
 *  An example's `choices` are picked in a bar over the frame, and the part gets each as a prop.
 *  Below 768 wide the height is a least height, and a part wider than the screen scrolls sideways. */
function Example({ Demo, code: written, source, page, fill, choices = [], height: preview = 288 }) {
  const [picks, setPicks] = useState({})
  const picked = pickedOf(choices, picks)
  const usage = codeAt(written, picked)
  const [tab, setTab] = useState('usage')
  const [own, setOwn] = useState('')
  const code = tab === 'source' && own ? own : usage
  const uses = drawnIn(own, page)
  const pick = (id) => {
    setTab(id)
    if (id === 'source' && !own) source.load().then(setOwn)
  }
  return (
    <div className="flex flex-col gap-3">
      <PreviewBar choices={choices} picked={picked} onPick={(name, value) => setPicks({ ...picks, [name]: value })} />
      <div className="overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08">
        <div style={{ '--preview-h': `${preview}px` }} className={`flex min-h-(--preview-h) flex-col justify-center-safe overflow-x-auto md:h-(--preview-h) ${preview === 480 ? 'md:overflow-y-auto' : 'md:overflow-x-visible'} ${fill ? '' : 'p-8'}`}>
          <div className={`flex w-full justify-center-safe ${fill ? 'min-h-(--preview-h) md:h-(--preview-h)' : ''}`}><Demo {...picked} /></div>
        </div>
        {source && (
          <div className="flex flex-col gap-3 border-t border-fg-08 bg-(--kol-codeblock-bg) px-4 pt-3">
            <TabsRow variant="text" size="md" className="gap-4" tabs={CODE_TABS} value={tab} onChange={pick} />
            {tab === 'source' && (
              <dl className="m-0 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-6 gap-y-1">
                <TieRow label="File" names={[source.path]} />
                {uses.length > 0 && <TieRow label="Drawn with" names={uses} />}
              </dl>
            )}
          </div>
        )}
        <div className={`${source ? '' : 'border-t border-fg-08'} [&_.kol-codeblock-float]:top-2.5 [&_.kol-codeblock-float]:right-2.5`}>
          <CodeBlock bare numbers actions={false} fold={CODE_LINES} foldLabel="View Code" maxHeight={CODE_MAX} language="jsx" code={code} />
        </div>
      </div>
    </div>
  )
}

/** A part of the page under its heading. `preview` marks the heading of a live example, and "On this page" draws a dot at it. */
const Section = ({ id, title, preview, children }) => (
  <section id={id} className="flex scroll-mt-20 flex-col gap-4">
    <h2 className="kol-doc-section-title" data-preview={preview ? '' : undefined}><HeadingLink id={id}>{title}</HeadingLink></h2>
    {children}
  </section>
)

export default function ComponentPage({ name }) {
  const page = pageOf(name)
  const { title, description, usage, examples, props } = page
  const [first, ...rest] = examples
  const taken = new Set(rest.map((e) => slugOf(e.title)))
  const partId = (part) => (taken.has(part.toLowerCase()) ? `${part.toLowerCase()}-props` : part.toLowerCase())
  const ties = useKey('f')
  const yaml = useKey('y')
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return undefined
    const frame = requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [hash])

  return (
    <article className="mx-auto flex w-full min-w-0 max-w-[640px] flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <header className="-mb-2 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="kol-doc-heading" data-preview={first ? '' : undefined}>{title}</h1>
          <PageActions page={page} />
        </div>
        {description && <p className="kol-doc-lede">{description}</p>}
      </header>
      {ties && <Ties name={name} />}
      {yaml && page.yaml && <div className="[&>*]:m-0"><CodeBlock language="yaml" filename={`content/${page.slug}.md`} code={page.yaml} fold={false} /></div>}
      {first && <Example {...first} page={title} />}
      <Section id="installation" title="Installation">
        <div className="[&>*]:m-0"><CodeBlock language="bash" code={installOf(page)} /></div>
      </Section>
      {usage && <Section id="usage" title="Usage"><MarkdownBody source={usage} variant="workshop" /></Section>}
      {rest.map((e) => (
        <Section key={e.id} id={slugOf(e.title)} title={e.title} preview>
          {e.text && <p className="kol-doc-body">{inline(e.text)}</p>}
          <Example {...e} page={title} />
        </Section>
      ))}
      {props.length > 0 && (
        <Section id="props" title="Props">
          {props.map(({ part, rows }) => (
            <Fragment key={part}>
              <h3 id={partId(part)} className="kol-doc-subsection-title scroll-mt-20 not-first-of-type:mt-4"><HeadingLink id={partId(part)}>{part}</HeadingLink></h3>
              <div className="overflow-x-auto"><Table variant="simple" width="column" columns={COLUMNS} rows={rows.map((r) => ({ id: r.prop, ...r }))} /></div>
            </Fragment>
          ))}
        </Section>
      )}
    </article>
  )
}
