import { A4Pages } from '@kolkrabbi/kol-component'
import { KIT_PAGES, ResumeGrid, ResumeMarginalia, ResumeProvider, ResumeRail, TREATMENTS, kitSections } from '@kolkrabbi/kol-resume'
import { client } from './client.js'
import { RESUME } from './resumeData.js'

const LAYOUTS = { marginalia: ResumeMarginalia, rail: ResumeRail, grid: ResumeGrid }
const assetUrl = (key) => client().assetUrl(key)

/** The kit for one treatment with everything handed to it: `letters` in place of the shelf's letters. */
export default function ResumeKit({ treatment, lang, parts, role, company, letters }) {
  const t = TREATMENTS.find((x) => x.slug === treatment)
  const Layout = LAYOUTS[t.slug]
  const nodes = Layout ? null : kitSections(lang, { preview: true, role, company })
  return (
    <ResumeProvider person={RESUME.person} records={RESUME.records} contact={RESUME.contact} letters={letters ?? RESUME.letters}
      portfolio={RESUME.portfolio} assetUrl={assetUrl} portrait={RESUME.portrait} copy={RESUME.copy}>
      {Layout ? <Layout lang={lang} /> : (
        <div className="kol-kit-preview" data-theme="light" data-kit-mode={t.mode} lang={lang}>
          {KIT_PAGES.filter((p) => parts.includes(p.id)).map(({ id, label }) => (t.mode === 'a4'
            ? <A4Pages key={id} label={label}>{nodes[id]}</A4Pages>
            : <section key={id} className="kol-kit-page" aria-label={label}>{nodes[id]}</section>))}
        </div>
      )}
    </ResumeProvider>
  )
}
