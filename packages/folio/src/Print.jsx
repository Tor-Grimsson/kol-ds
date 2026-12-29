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
    <div className="h-full overflow-auto mobile:h-auto mobile:overflow-visible mobile:[&_[data-print-preview]]:h-[760px] mobile:[&_[data-print-preview]]:w-[calc(100%/0.7)] mobile:[&_[data-print-preview]]:flex-none mobile:[&_[data-print-preview]]:origin-top-left mobile:[&_[data-print-preview]]:scale-70 mobile:[&_[data-print-preview]]:-mb-[228px]" data-folio-print>
      <PrintStudio key={doc?.key ?? 'blank'} studio={studio} logoSvg={logoSvg} logoPngUrl={logoPngUrl} meta={meta}
        templates={templates} markdown={doc?.source} />
    </div>
  )
}
