import { DemoBar } from '@kolkrabbi/kol-shell'
import { useMediaQuery } from '@kolkrabbi/kol-component'

export const frame = 360

export default function DemoBarPreview() {
  const phone = useMediaQuery('(max-width: 767px)')
  return (
    <div className={`flex h-dvh flex-col bg-surface-primary ${phone ? 'pt-[47px]' : ''}`}>
      <DemoBar phone={phone} text="This is the demo. Nothing you make here is kept." phoneText="Demo. Nothing here is kept." action="Sign in" />
      <div className="min-h-0 flex-1 bg-surface-secondary" />
    </div>
  )
}
