import { Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ContentCard, ContentCollection, SectionText } from '@kolkrabbi/kol-component'
import { PhoneRow } from '@kolkrabbi/kol-shell'
import { KitOptions, ResumeProvider, ResumeSource, TREATMENTS, readKitOptions, readLang } from './resume/index.js'
import './resume/kol-resume.css'
import { client } from './client.js'
import { RESUME, treatmentPdfName } from './resumeData.js'
import ResumeKit, { sheetZoom } from './ResumeKit.jsx'
import ResumePdf from './ResumePdf.jsx'
import ResumeApplications from './ResumeApplications.jsx'
import { useNarrow } from './Shell.jsx'

const assetUrl = (key) => client().assetUrl(key)

function Library() {
  const { search } = useLocation()
  const navigate = useNavigate()
  const narrow = useNarrow()
  const open = (t) => navigate({ pathname: `/resume/t/${t.slug}`, search })
  if (narrow) {
    return (
      <div className="flex flex-col px-(--kol-phone-margin)">
        <p className="kol-ui-body m-0 pt-2 pb-4 text-oq-64">Every treatment of the source. Open one to preview it.</p>
        {TREATMENTS.map((t) => <PhoneRow key={t.slug} title={t.label} sub={<span className="block whitespace-normal">{t.blurb}</span>} className="py-3" onClick={() => open(t)} />)}
      </div>
    )
  }
  return (
    <main className="p-8 md:p-12 max-w-5xl">
      <SectionText variant="page" eyebrow="Resume" headline="Library" body="Every treatment of the source. Open one to preview it." />
      <ContentCollection min="320px">
        {TREATMENTS.map((t) => (
          <ContentCard key={t.slug} variant="article" media={false} eyebrow={t.kind === 'kit' ? 'Kit' : 'Layout'} title={t.label} body={t.blurb}
            onClick={() => open(t)} />
        ))}
      </ContentCollection>
    </main>
  )
}

function Treatment() {
  const { slug } = useParams()
  const { search } = useLocation()
  const [params] = useSearchParams()
  const narrow = useNarrow()
  const t = TREATMENTS.find((x) => x.slug === slug)
  if (!t) return <Navigate to="/resume/library" replace />
  const lang = readLang(params)
  const { pages: parts, role, company } = readKitOptions(params)
  return (
    <>
      <div className="sticky top-0 z-20 flex flex-wrap items-center gap-2 border-b border-fg-08 bg-surface-primary px-6 py-3 mobile:static mobile:border-0 mobile:bg-transparent mobile:px-(--kol-phone-margin) print:hidden">
        <KitOptions kit={t.kind === 'kit'} />
        <ResumePdf key={slug + search} sheet={`/sheet/t/${slug}${search}`} name={treatmentPdfName(t, { lang, role, company })} />
      </div>
      <div className="overflow-x-auto" data-density="desk" style={sheetZoom(narrow)}><ResumeKit treatment={slug} lang={lang} parts={parts} role={role} company={company} /></div>
    </>
  )
}

export default function FolioResume() {
  const narrow = useNarrow()
  return (
    <ResumeProvider person={RESUME.person} records={RESUME.records} contact={RESUME.contact} letters={RESUME.letters}
      portfolio={RESUME.portfolio} assetUrl={assetUrl} portrait={RESUME.portrait} copy={RESUME.copy}>
      <Routes>
        <Route index element={<ResumeSource titled={!narrow} />} />
        <Route path="library" element={<Library />} />
        <Route path="t/:slug" element={<Treatment />} />
        <Route path="applications" element={<ResumeApplications />} />
      </Routes>
    </ResumeProvider>
  )
}
