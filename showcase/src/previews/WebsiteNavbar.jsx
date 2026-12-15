import { WebsiteNavbar, WorkViewProvider } from '@kolkrabbi/kol-framework'
import { SITE } from '../lib/websiteFixture.jsx'

export const stage = 'full'
export const frame = 360

export default function WebsiteNavbarPreview() {
  return (
    <WorkViewProvider>
      <WebsiteNavbar {...SITE} />
      <div className="h-[200vh] pt-[var(--kol-nav-h)] px-8 kol-sans-body-02 text-meta">Scroll to hide the bar; scroll up to bring it back. The button opens the takeover.</div>
    </WorkViewProvider>
  )
}
