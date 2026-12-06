// The showcase's own copy of the Specimen kit, unpublished (plan-2026-12-05-brand-side-leaves-foundry-retires W4.1;
// user 2026-12-05: "leave them in kol-styleguide, and just have a unpublished copy in showcase"). Copied verbatim from
// @kolkrabbi/kol-styleguide 0.32.0 (published from kol-branding as 0.32.1), which kol-branding now owns and publishes. From here the two copies may differ: this
// one shows the system's type, the published one a brand's. The three rules they use are in the showcase's own CSS (src/index.css), carried from kol-theme's kol-components-foundry.css.
//
// THE SPECIMEN KIT (2026-11-14, type-ramp plan 7.5): one code home for the Figma Specimen family, names and props
// equal to the library masters (Styleguide page).
// The Specimen fold (2026-12-04, plan-2026-12-04-type-in-figma-one-ramp-one-specimen W3.2): eighteen became ten. The
// ramp is one component (`weights`, `rows`), with one section and one row; the eight old names are aliases on the
// retirement ledger (specimenAliases.jsx).
export { default as SpecimenSample } from './SpecimenSample.jsx'
export { default as SpecimenHeader } from './SpecimenHeader.jsx'
// the rest of the Figma family (Sheet, Display and cards, Ramp sections); the ramp reads kol-theme's 48
// `--kol-ramp-*` steps through RAMP, and a sheet's font is a prop passed down
export { default as SpecimenSheet } from './SpecimenSheet.jsx'
export { default as SpecimenFooterGroup } from './SpecimenFooterGroup.jsx'
export { default as SpecimenDisplay } from './SpecimenDisplay.jsx'
export { default as SpecimenFontCard } from './SpecimenFontCard.jsx'
export { default as SpecimenFontSheet } from './SpecimenFontSheet.jsx'
export { default as SpecimenRamp } from './SpecimenRamp.jsx'
export { default as SpecimenRampSection } from './SpecimenRampSection.jsx'
export { default as SpecimenRampRow, readMeta } from './SpecimenRampRow.jsx'
export { RAMP } from './specimenRamp.js'
export {
  SpecimenWeights, SpecimenWeightsSection, SpecimenWeightsRow, SpecimenLive,
  SpecimenSpec, SpecimenSampleGroup, SpecimenNote, SpecimenFontFace,
} from './specimenAliases.jsx'
