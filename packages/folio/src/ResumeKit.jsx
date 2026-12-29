import { useLayoutEffect, useRef, useState } from 'react'
import { A4, A4Page, A4Pages } from '@kolkrabbi/kol-component'
import { KIT_PAGES, ResumeGrid, ResumeMarginalia, ResumeProvider, ResumeRail, TREATMENTS, kitSections } from './resume/index.js'
import { client } from './client.js'
import { RESUME } from './resumeData.js'

const LAYOUTS = { marginalia: ResumeMarginalia, rail: ResumeRail, grid: ResumeGrid }
const assetUrl = (key) => client().assetUrl(key)

/** The kit for one treatment with everything handed to it: `letters` in place of the shelf's letters. */
export default function ResumeKit({ treatment, lang, parts, role, company, letters }) {
  const t = TREATMENTS.find((x) => x.slug === treatment)
  const Layout = LAYOUTS[t.slug]
  const nodes = Layout ? null : kitSections(lang, { preview: true, role, company })
  return (
    <ResumeProvider person={RESUME.person} records={RESUME.records} contact={RESUME.contact} letters={letters ?? RESUME.letters}
      portfolio={RESUME.portfolio} assetUrl={assetUrl} portrait={RESUME.portrait} copy={RESUME.copy}>
      {Layout ? <Layout lang={lang} /> : (
        <div className="kol-kit-preview" data-theme="light" data-kit-mode={t.mode} lang={lang}>
          {KIT_PAGES.filter((p) => parts.includes(p.id)).map(({ id, label }) => (t.mode === 'a4'
            ? <A4Pages key={id} label={label}>{nodes[id]}</A4Pages>
            : <A4Page key={id} grow margin={0} className="kol-kit-page" label={label}>{nodes[id]}</A4Page>))}
        </div>
      )}
    </ResumeProvider>
  )
}

const FIRST = { continuous: ['resume'], a4: ['cover'] }

/** SheetPicture: a treatment's first page as a picture, as wide as its box. */
export function SheetPicture({ treatment, className = '' }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / A4.width))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  const mode = TREATMENTS.find((x) => x.slug === treatment).mode
  return (
    <span ref={box} aria-hidden inert className={`pointer-events-none relative block shrink-0 overflow-hidden text-left ${className}`} style={{ aspectRatio: `${A4.width} / ${A4.height}` }} data-sheet-picture={treatment} data-density="desk">
      {scale > 0 && <span className="absolute left-0 top-0 block origin-top-left" style={{ width: A4.width, transform: `scale(${scale})` }}><ResumeKit treatment={treatment} lang="en" parts={FIRST[mode] ?? []} /></span>}
    </span>
  )
}
