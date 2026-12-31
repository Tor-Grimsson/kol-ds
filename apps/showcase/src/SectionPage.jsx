import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { hrefOf, slugOf } from './catalog.js'

const Names = ({ section, names }) => names.length > 0 && (
  <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
    {names.map((name) => (
      <li key={name}><Link to={hrefOf(section, name)} className="kol-doc-body hover:underline">{name}</Link></li>
    ))}
  </ul>
)

export default function SectionPage({ section }) {
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10">
      <DocHeader title={section.label} lede={section.lead} />
      {Object.entries(section.groups).map(([group, names]) => (
        <DocSection key={group} id={slugOf(group)} title={group}>
          {Array.isArray(names)
            ? <Names section={section} names={names} />
            : Object.entries(names).map(([sub, under]) => (
              <Fragment key={sub}>
                <h3 className="kol-doc-subsection-title not-first-of-type:mt-4">{sub}</h3>
                <Names section={section} names={under} />
              </Fragment>
            ))}
        </DocSection>
      ))}
    </div>
  )
}
