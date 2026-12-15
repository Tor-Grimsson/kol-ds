import { DocSection } from '@kolkrabbi/kol-workshop'

export const stage = 'lg'

export default function DocSectionPreview() {
  return (
    <DocSection title="Usage" lede="Import it from the package and pass a label.">
      <p className="kol-doc-body">The section's content goes here.</p>
    </DocSection>
  )
}
