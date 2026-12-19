import { Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ContentCard, ContentCollection, SectionText } from '@kolkrabbi/kol-component'
import { KitOptions, ResumeProvider, ResumeSource, TREATMENTS, readKitOptions, readLang } from '@kolkrabbi/kol-resume'
import '@kolkrabbi/kol-resume/kol-resume.css'
import { client } from './client.js'
import { RESUME, treatmentPdfName } from './resumeData.js'
import ResumeKit from './ResumeKit.jsx'
import ResumePdf from './ResumePdf.jsx'
import ResumeApplications from './ResumeApplications.jsx'

const assetUrl = (key) => client().assetUrl(key)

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

function Treatment() {
  const { slug } = useParams()
  const { search } = useLocation()
  const [params] = useSearchParams()
  const t = TREATMENTS.find((x) => x.slug === slug)
  if (!t) return <Navigate to="/resume/library" replace />
  const lang = readLang(params)
  const { pages: parts, role, company } = readKitOptions(params)
  return (
    <>
      <div className="sticky top-0 z-20 flex flex-wrap items-center gap-2 border-b border-fg-08 bg-surface-primary px-6 py-3 print:hidden">
        <KitOptions kit={t.kind === 'kit'} />
        <ResumePdf key={slug + search} sheet={`/sheet/t/${slug}${search}`} name={treatmentPdfName(t, { lang, role, company })} />
      </div>
      <div className="overflow-x-auto"><ResumeKit treatment={slug} lang={lang} parts={parts} role={role} company={company} /></div>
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
        <Route path="applications" element={<ResumeApplications />} />
      </Routes>
    </ResumeProvider>
  )
}
