import { Link } from 'react-router-dom'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { hrefOf, slugOf } from './catalog.js'

export default function SectionPage({ section }) {
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10">
      <DocHeader title={section.label} lede={section.lead} />
      {Object.entries(section.groups).map(([group, names]) => (
        <DocSection key={group} id={slugOf(group)} title={group}>
          {names.length > 0 && (
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              {names.map((name) => (
                <li key={name}><Link to={hrefOf(section, name)} className="kol-doc-body hover:underline">{name}</Link></li>
              ))}
            </ul>
          )}
        </DocSection>
      ))}
    </div>
  )
}
