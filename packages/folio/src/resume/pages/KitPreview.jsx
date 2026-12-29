import { useSearchParams } from 'react-router-dom'
import { A4Page, A4Pages } from '@kolkrabbi/kol-component'
import { kitSections } from '../lib/kitSections.jsx'
import { KIT_PAGES, readKitOptions } from '../lib/kitOptions.js'

/**
 * Whole-kit preview: stacks the application kit (Cover → Resume → Cover Letter
 * → Portfolio → Let's talk) in the plain ink-on-white look the PDF export
 * produces (`scripts/export-kit.sh --v2`). The section components are reused
 * verbatim: data drives them, so this preview never drifts from the source.
 *
 * Two modes, the two `kit` treatments (/resume/t/kit-continuous, /resume/t/kit-a4):
 *   - 'continuous': each section on an A4-width sheet that grows for its content.
 *   - 'a4':         each section standardized to a true A4 sheet (1:√2), content
 *                   scaled to fit one page.
 *
 * The pages only: lay it in an A4Canvas for the ground, the zoom and the drag.
 *
 * Which sections are included, and the Role/Company the letter is addressed to,
 * come from the URL query (lib/kitOptions.js) so the headless export inherits
 * them by loading the same URL. The treatment route's rail edits them.
 *
 * The light theme is scoped to the preview container (data-theme), so opening it
 * does NOT flip the surrounding app chrome from dark to light.
 *
 * @param {'continuous'|'a4'} [mode='continuous']  each section on a sheet that grows, or on true A4 sheets
 * @param {'en'|'is'}         [lang='en']          the language
 * @param {string[]}          [pages]              the sections, by id; unset, the address's `?pages=`, then all
 * @param {string}            [role]               the role the letter names; unset, the address's `?role=`
 * @param {string}            [company]            the company the letter is to; unset, the address's `?company=`
 */
export default function KitPreview({ mode = 'continuous', lang = 'en', pages: parts, role: roleProp, company: companyProp }) {
  const [params] = useSearchParams()
  const options = readKitOptions(params)
  const role = roleProp ?? options.role
  const company = companyProp ?? options.company

  const nodes = kitSections(lang, { preview: true, role, company })
  const pages = KIT_PAGES.filter((p) => (parts ?? options.pages).includes(p.id))

  return (
    <div className="kol-kit-preview" data-theme="light" data-kit-mode={mode} lang={lang}>
      {pages.map(({ id, label }) =>
        mode === 'a4' ? (
          <A4Pages key={id} label={label}>{nodes[id]}</A4Pages>
        ) : (
          <A4Page key={id} grow margin={0} className="kol-kit-page" label={label}>
            {nodes[id]}
          </A4Page>
        ),
      )}
    </div>
  )
}
