import { useLocation, useSearchParams } from 'react-router-dom'
import PrintStudio from '@kolkrabbi/kol-print/studio'
import { findDoc } from './shelf.js'
import { printConfig } from './features.js'
import { FolioPlacePhone } from './FolioPhone.jsx'
import { useNarrow } from './Shell.jsx'

let kept = null

/**
 * Print: a text as A4 pages: what the writer sent (`state.text`), the document in `?doc=`, or a sample. What was changed
 * here is kept while the app is open, so a turned tablet or a look at another page loses nothing.
 */
export default function Print() {
  const [params] = useSearchParams()
  const { state, key } = useLocation()
  const narrow = useNarrow()
  const [collection, ...rest] = (params.get('doc') ?? '').split('/')
  const doc = collection ? findDoc(collection, rest.join('/')) : null
  const { studio, logoSvg, logoPngUrl, meta, templates } = printConfig()
  const id = state?.text ? key : doc?.key ?? 'blank'
  const source = state?.text ?? doc?.source
  const last = kept?.id === id && kept.source === source ? kept : null
  const page = (
    <PrintStudio key={id} layout={last?.layout} onChange={(all) => { kept = { id, source, ...all } }} studio={studio} logoSvg={logoSvg} logoPngUrl={logoPngUrl} meta={last?.meta ?? (state?.title ? { ...meta, title: state.title } : meta)}
      templates={templates} markdown={last?.markdown ?? source} />
  )
  if (narrow) return <FolioPlacePhone place={{ label: 'Print' }} trail={[]}>{page}</FolioPlacePhone>
  return <div className="h-full" data-folio-print>{page}</div>
}
