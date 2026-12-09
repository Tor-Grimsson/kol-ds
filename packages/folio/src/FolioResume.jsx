/* FOLIO'S RESUME (plan-2026-12-09-folio-tickets-and-leftovers 1.2): kol-resume over the documents on the host's Resume
   shelf (resume.js reads them), under Folio's /resume: the Source at /resume, the Library at /resume/library, a treatment
   at /resume/t/:slug, as kol-studio's Resume place has them. kol-resume's Source is drawn as it ships; the Library and a
   treatment are its own pages without their export controls (Folio prints in 1.3): the cards open, the toolbar keeps the
   options. A saved document shows on the next load, when the library is read again. */
import { Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ContentCard, ContentCollection, SectionText } from '@kolkrabbi/kol-component'
import { KitOptions, KitPreview, ResumeGrid, ResumeMarginalia, ResumeProvider, ResumeRail, ResumeSource, TREATMENTS, readLang } from '@kolkrabbi/kol-resume'
import '@kolkrabbi/kol-resume/kol-resume.css'
import { DOCS } from './shelf.js'
import { client } from './client.js'
import { resumeOf } from './resume.js'

const RESUME = resumeOf(DOCS.filter((d) => d.shelf === 'resume'))
const assetUrl = (key) => client().assetUrl(key)
const LAYOUTS = { marginalia: ResumeMarginalia, rail: ResumeRail, grid: ResumeGrid }

/* kol-resume's ResumeLibrary, its cards without their downloads and without the Export options */
function Library() {
  const { search } = useLocation()
  const navigate = useNavigate()
  return (
    <main className="p-8 md:p-12 max-w-5xl">
      <SectionText variant="page" eyebrow="Resume" headline="Library" body="Every treatment of the source. Open one to preview it." />
      <ContentCollection min="320px">
        {TREATMENTS.map((t) => (
          <ContentCard key={t.slug} variant="article" media={false} eyebrow={t.kind === 'kit' ? 'Kit' : 'Layout'} title={t.label} body={t.blurb}
            onClick={() => navigate({ pathname: `/resume/t/${t.slug}`, search })} />
        ))}
      </ContentCollection>
    </main>
  )
}

/* kol-resume's ResumeTreatment, its toolbar without the ExportButtons */
function Treatment() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const t = TREATMENTS.find((x) => x.slug === slug)
  if (!t) return <Navigate to="/resume/library" replace />
  const lang = readLang(params)
  const Layout = LAYOUTS[t.slug]
  return (
    <>
      <div className="sticky top-0 z-20 flex flex-wrap items-center gap-2 border-b border-fg-08 bg-surface-primary px-6 py-3 print:hidden">
        <KitOptions kit={t.kind === 'kit'} />
      </div>
      <div className="overflow-x-auto">{t.kind === 'kit' ? <KitPreview mode={t.mode} lang={lang} /> : <Layout lang={lang} />}</div>
    </>
  )
}

export default function FolioResume() {
  return (
    <ResumeProvider person={RESUME.person} records={RESUME.records} contact={RESUME.contact} letters={RESUME.letters}
      portfolio={RESUME.portfolio} assetUrl={assetUrl} portrait={RESUME.portrait} copy={RESUME.copy}>
      <Routes>
        <Route index element={<ResumeSource />} />
        <Route path="library" element={<Library />} />
        <Route path="t/:slug" element={<Treatment />} />
      </Routes>
    </ResumeProvider>
  )
}
