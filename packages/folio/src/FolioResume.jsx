import { useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ContentCard, SectionText } from '@kolkrabbi/kol-component'
import { CatalogGrid, PhoneRow } from '@kolkrabbi/kol-shell'
import { KitOptionsFields, ResumeFrame, ResumeProvider, ResumeSource, TREATMENTS, readKitOptions, readLang } from './resume/index.js'
import './resume/kol-resume.css'
import { client } from './client.js'
import { RESUME, treatmentPdfName } from './resumeData.js'
import ResumeKit, { SheetPicture } from './ResumeKit.jsx'
import ResumePdf from './ResumePdf.jsx'
import ResumeApplications from './ResumeApplications.jsx'
import { useNarrow } from './Shell.jsx'

const assetUrl = (key) => client().assetUrl(key)

const nameOf = (t) => t.label.replace(' · ', ', ')

function Library() {
  const { search } = useLocation()
  const navigate = useNavigate()
  const narrow = useNarrow()
  const [picked, setPicked] = useState(null)
  const open = (t) => navigate({ pathname: `/resume/t/${t.slug}`, search })
  if (narrow) {
    return (
      <div className="flex flex-col px-(--kol-phone-margin)">
        <p className="kol-ui-body m-0 pt-2 pb-4 text-oq-64">Every treatment of the source. Open one to preview it.</p>
        {TREATMENTS.map((t) => <PhoneRow key={t.slug} title={t.label} lead={<SheetPicture treatment={t.slug} className="w-12" />} sub={<span className="block whitespace-normal">{t.blurb}</span>} className="py-3" onClick={() => open(t)} />)}
      </div>
    )
  }
  return (
    <main data-resume-library>
      <div className="max-w-5xl px-8 pt-8 md:pt-12">
        <SectionText variant="page" eyebrow="Resume" headline="Library" body="Every treatment of the source. Open one to preview it." />
      </div>
      <div className="contents" onClick={(e) => { if (!e.target.closest('[data-file-card]')) setPicked(null) }}>
        <CatalogGrid browser>
          {TREATMENTS.map((t) => (
            <ContentCard key={t.slug} file={{ id: t.slug, name: nameOf(t), icon: 'file-text' }} ratio="794 / 1123"
              selected={picked === t.slug} onSelect={() => setPicked(t.slug)} onOpen={() => open(t)}
              media={<SheetPicture treatment={t.slug} className="w-full" />}
              meta={<span className="line-clamp-3" title={t.blurb}>{t.blurb}</span>} />
          ))}
        </CatalogGrid>
      </div>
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
    <ResumeFrame title={nameOf(t)} controls={<KitOptionsFields kit={t.kind === 'kit'} />}
      actions={<ResumePdf key={slug + search} sheet={`/sheet/t/${slug}${search}`} name={treatmentPdfName(t, { lang, role, company })} />}>
      <ResumeKit treatment={slug} lang={lang} parts={parts} role={role} company={company} />
    </ResumeFrame>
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
