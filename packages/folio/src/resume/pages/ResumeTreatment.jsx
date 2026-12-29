import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import KitPreview from './KitPreview.jsx'
import ResumeMarginalia from './ResumeMarginalia.jsx'
import ResumeRail from './ResumeRail.jsx'
import ResumeGrid from './ResumeGrid.jsx'
import ExportButtons from '../components/ExportButtons.jsx'
import { KitOptionsFields } from '../components/KitOptions.jsx'
import ResumeFrame from '../components/ResumeFrame.jsx'
import { TREATMENTS } from '../lib/treatments.js'
import { readKitOptions } from '../lib/kitOptions.js'
import { readLang } from '../lib/i18n.js'

const LAYOUTS = { marginalia: ResumeMarginalia, rail: ResumeRail, grid: ResumeGrid }

export default function ResumeTreatment() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const t = TREATMENTS.find((x) => x.slug === slug)
  if (!t) return <Navigate to="/resume/library" replace />

  const lang = readLang(params)
  const isKit = t.kind === 'kit'
  const Layout = LAYOUTS[t.slug]

  return (
    <ResumeFrame className="h-dvh" title={t.label} controls={<KitOptionsFields kit={isKit} />}
      actions={<ExportButtons treatment={t} lang={lang} options={readKitOptions(params)} />}>
      {isKit ? <KitPreview mode={t.mode} lang={lang} /> : <Layout lang={lang} />}
    </ResumeFrame>
  )
}
