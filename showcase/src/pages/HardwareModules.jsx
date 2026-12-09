import { DocHeader } from '@kolkrabbi/kol-workshop'
import PreviewCard from '../lib/PreviewCard.jsx'
import { PREVIEWS } from '../lib/previews-registry.js'
import { DocArticle } from '../lib/MdxDoc.jsx'

/* THE MODULES PAGE (plan-2026-12-09-folio-tickets-and-leftovers 2.1): kol-hardware's module faces have no page each; they
   are drawn here, a rack per group of kol-fxr's module picker, and each face's own page points at this preview (SHOWN_IN). */
export default function HardwareModules() {
  return (
    <DocArticle header={<DocHeader eyebrow="Components / kol-hardware" title="Modules" lede="Every module face in its frame and its rack, one tab per group of kol-fxr's module picker. The jacks are drawn unwired; the app hands its patching jack." />}>
      <PreviewCard entry={PREVIEWS.Modules} />
    </DocArticle>
  )
}
