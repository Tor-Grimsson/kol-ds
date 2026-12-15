import { ScreenLanding } from '@kolkrabbi/kol-shell'

const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>
const PLACES = ['Home', 'File', 'Labs', 'Morph', 'Randomiser'].map((label, i) => ({ label, icon: ['home-01', 'file', 'globe', 'swap', 'refresh'][i], still: `/samples/photos/tt-0${(i % 3) + 1}.jpg` }))

export default function ScreenLandingPreview() {
  return <Phone><ScreenLanding items={PLACES} onOpen={() => {}} crumb={['Apps']} groups={[[{ label: 'Apps', check: true, run() {} }]]} /></Phone>
}
