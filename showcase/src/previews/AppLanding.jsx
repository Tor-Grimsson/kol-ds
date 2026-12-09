import { AppLanding } from '@kolkrabbi/kol-shell'

/* An app's signed-out page (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.5): every word and picture is the host's */
const STILLS = ['Home', 'Labs', 'Monitor', 'Type', 'Write', 'Tuner'].map((label) => ({ label, still: '', text: `What ${label} is for, in one line.` }))

export default function AppLandingPreview() {
  return (
    <div className="h-[720px] overflow-hidden [&_[data-screen]]:h-full!">
      <AppLanding mark={<span className="size-8 rounded-[var(--kol-radius-4)] bg-accent-primary" />} name="app" headerAction={{ label: 'Sign in' }}
        title="Images, motion and type, made in the browser." lede="One line on what the app is and who it is for."
        actions={[{ label: 'Try the demo', primary: true }, { label: 'Sign in' }]} note="The demo keeps nothing." stills={STILLS} footer="Made by Kolkrabbi." />
    </div>
  )
}
