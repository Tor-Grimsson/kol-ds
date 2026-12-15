import { AppCarousel } from '@kolkrabbi/kol-shell'

const PLACES = ['Home', 'File', 'Labs', 'Morph', 'Randomiser'].map((label, i) => ({ label, icon: ['home-01', 'file', 'globe', 'swap', 'refresh'][i], still: `/samples/photos/tt-0${(i % 3) + 1}.jpg` }))

export default function AppCarouselPreview() {
  return <div className="w-full"><AppCarousel items={PLACES} onOpen={() => {}} /></div>
}
