import { ScreenLanding } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>
const PLACES = ['Home', 'File', 'Labs', 'Morph', 'Randomiser'].map((label, i) => ({ label, icon: ['home-01', 'file', 'globe', 'swap', 'refresh'][i], still: `/samples/photos/tt-0${(i % 3) + 1}.jpg` }))

/* kol-fxr's landing (plan-2026-12-08-ds-owns-the-ui 3.2): the carousel alone, the mark, the arrows, the crumb, Open */
export default function ScreenLandingPreview() {
  return <Phone><ScreenLanding items={PLACES} onOpen={() => {}} crumb={['Apps']} groups={[[{ label: 'Apps', check: true, run() {} }]]} /></Phone>
}
