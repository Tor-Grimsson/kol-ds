import { DocsToc } from '@kolkrabbi/kol-component'
import MarkdownBody from '@kolkrabbi/kol-framework/src/MarkdownBody.jsx'
import AppLanding from '@kolkrabbi/kol-shell/src/AppLanding.jsx'
import manifest from '../extension/manifest.json'
import { LINKS, SETTINGS, SETUP } from './landingText.js'
import { sectionsText, tocOf } from './reference/index.js'

const ZIP = `vcap-${manifest.version}.zip`
const SOURCE = [SETUP, SETTINGS, LINKS].map((group) => sectionsText(group)).join('\n\n---\n\n')
const TOC = tocOf([...SETUP, ...SETTINGS, ...LINKS])

export default function App() {
  return (
    <AppLanding
      name="vcap"
      mark={<img src="/vcap/icon-192.png" alt="" width="32" height="32" className="shrink-0 rounded-[var(--kol-radius-4)]" />}
      title="skinless tab recording, driven from the devtools console."
      lede="chromium extension — unpacked install. chrome, edge, brave, arc, vivaldi, opera."
      actions={[{ label: `[download] ${ZIP}`, primary: true, href: `/vcap/${ZIP}`, download: true }]}
      note={`v${manifest.version}`}
      picture="/vcap/vcap-ss.png"
    >
      <div className="mx-auto w-full max-w-[760px] px-5 pb-16">
        <MarkdownBody variant="docs" source={SOURCE} />
      </div>
      <footer className="mx-auto flex w-full max-w-[1200px] items-center gap-3 px-5 pb-6 text-[11px] leading-[15px] text-oq-64">
        <a href="https://kolkrabbi.io" target="_blank" rel="noopener" aria-label="Kolkrabbi Vinnustofa"><img src="/vcap/favicon.svg" alt="" width="40" height="40" /></a>
        <p><a href="https://kolkrabbi.io" target="_blank" rel="noopener">Kolkrabbi Vinnustofa</a> 2026</p>
      </footer>
      <DocsToc variant="rail" toc={TOC} className="max-xl:hidden" />
    </AppLanding>
  )
}
