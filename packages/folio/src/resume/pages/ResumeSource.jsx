import { useSearchParams } from 'react-router-dom'
import LangToggle from '../components/LangToggle.jsx'
import { kitSections } from '../lib/kitSections.jsx'
import { KIT_PAGES } from '../lib/kitOptions.js'
import { readLang } from '../lib/i18n.js'

/** The kit as plain text. `titled={false}` leaves its title out, on a page that has one (Folio's phone page). */
export default function ResumeSource({ titled = true }) {
  const [params] = useSearchParams()
  const lang = readLang(params)
  const nodes = kitSections(lang)

  return (
    <div className={`kol-resume-source px-8 py-8 md:py-12 max-w-5xl${titled ? '' : ' mobile:px-(--kol-phone-margin) mobile:pt-4'}`} data-type-free={titled ? undefined : true}>
      <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          {titled && <p className="kol-helper-12 text-meta uppercase mb-2">Resume</p>}
          {titled && <h1 className="kol-sans-display-03 text-emphasis mb-2">Source</h1>}
          <p className="kol-sans-body-02 text-body max-w-prose">
            The application kit as plain text: every section on one page, in kit order. Treatments and exports live in the Library.
          </p>
        </div>
        <LangToggle className="print:hidden" />
      </header>

      {KIT_PAGES.map(({ id, label }, i) => (
        <section key={id} id={id} aria-label={label} className="border-t border-fg-08 pt-6 mb-14">
          <p className="kol-helper-10 text-subtle uppercase mb-6">
            {String(i + 1).padStart(2, '0')} · {label}
          </p>
          {nodes[id]}
        </section>
      ))}
    </div>
  )
}
