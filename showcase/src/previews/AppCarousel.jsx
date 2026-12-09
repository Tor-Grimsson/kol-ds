import { AppCarousel } from '@kolkrabbi/kol-shell'

const PLACES = ['Home', 'File', 'Labs', 'Morph', 'Randomiser'].map((label, i) => ({ label, icon: ['home-01', 'file', 'globe', 'swap', 'refresh'][i], still: `/samples/photos/tt-0${(i % 3) + 1}.jpg` }))

/* kol-fxr's app carousel (plan-2026-12-08-ds-owns-the-ui 3.2): every place handed in is a card; drag, or tap a side card */
export default function AppCarouselPreview() {
  return <div className="w-full"><AppCarousel items={PLACES} onOpen={() => {}} /></div>
}
