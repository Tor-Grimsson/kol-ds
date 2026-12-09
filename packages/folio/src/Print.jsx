/* FOLIO'S PRINT PLACE (plan-2026-12-09-folio-tickets-and-leftovers 1.3): kol-print's PrintStudio, the tool kol-studio built,
   with the document `?doc=<collection>/<id>` names, or a blank page. The studio's details (its header, logo) are the
   host's, through `<Folio print={…}>`; Folio ships none. PDF, DOCX and MD come out of PrintStudio as they do anywhere. */
import { useSearchParams } from 'react-router-dom'
import PrintStudio from '@kolkrabbi/kol-print/studio'
import { findDoc } from './shelf.js'
import { printConfig } from './features.js'

export default function Print() {
  const [params] = useSearchParams()
  const [collection, ...rest] = (params.get('doc') ?? '').split('/')
  const doc = collection ? findDoc(collection, rest.join('/')) : null
  const { studio = {}, logoSvg, logoPngUrl, meta, templates } = printConfig()
  return (
    <div className="h-full overflow-auto">
      <PrintStudio key={doc?.key ?? 'blank'} studio={studio} logoSvg={logoSvg} logoPngUrl={logoPngUrl} meta={meta}
        templates={templates} markdown={doc?.source} />
    </div>
  )
}
