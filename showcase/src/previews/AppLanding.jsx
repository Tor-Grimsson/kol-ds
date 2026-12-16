import { AppLanding } from '@kolkrabbi/kol-shell'

export const frame = 720

const STILLS = ['Home', 'Labs', 'Monitor', 'Type', 'Write', 'Tuner'].map((label, i) => ({ label, still: `/samples/photos/tt-0${i + 2}.jpg`, text: `What ${label} is for, in one line.` }))

export default function AppLandingPreview() {
  return (
    <>
      <AppLanding mark={<span className="size-8 rounded-[var(--kol-radius-4)] bg-accent-primary" />} name="app" headerAction={{ label: 'Sign in' }}
        title="Images, motion and type, made in the browser." lede="One line on what the app is and who it is for."
        actions={[{ label: 'Try the demo', primary: true }, { label: 'Sign in' }]} note="The demo keeps nothing." picture="/samples/photos/tt-01.jpg" stills={STILLS} footer="Made by Kolkrabbi." />
    </>
  )
}
