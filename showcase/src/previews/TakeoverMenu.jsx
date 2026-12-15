import { TakeoverMenu } from '@kolkrabbi/kol-framework'
import { SITE } from '../lib/websiteFixture.jsx'

export const stage = 'full'
export const frame = 560

export default function TakeoverMenuPreview() {
  const { logomark, name, navItems, takeover } = SITE
  return <TakeoverMenu open onClose={() => {}} logomark={logomark} name={name} navItems={navItems} {...takeover} />
}
