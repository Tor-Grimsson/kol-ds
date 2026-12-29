import AppLanding from '@kolkrabbi/kol-shell/src/AppLanding.jsx'
import { TerminalWindow } from '@kolkrabbi/kol-terminal'
import { pulse } from '@kolkrabbi/kol-pulse/program'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

const RUN = 'npx @kolkrabbi/kol-pulse'
const KEEP = 'kol-pulse-settings'
const PULSE = pulse({
  name: '',
  load: () => { try { return JSON.parse(localStorage.getItem(KEEP) || '{}') } catch { return {} } },
  save: (settings) => { try { localStorage.setItem(KEEP, JSON.stringify(settings)) } catch { return } },
})

const MARK = <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden className="shrink-0"><path d="M0.75 3.25L5.75 3.25L5.75 5.75L8.25 5.75L8.25 8.25L10.75 8.25L10.75 10.75L13.25 10.75L13.25 13.25L10.75 13.25L10.75 15.75L8.25 15.75L8.25 18.25L5.75 18.25L5.75 20.75L0.75 20.75L0.75 18.25L3.25 18.25L3.25 15.75L5.75 15.75L5.75 13.25L8.25 13.25L8.25 10.75L5.75 10.75L5.75 8.25L3.25 8.25L3.25 5.75L0.75 5.75ZM10.75 18.25L23.25 18.25L23.25 20.75L10.75 20.75Z" fill="currentColor" /></svg>

export default function App() {
  return (
    <AppLanding
      variant="stage"
      name="pulse"
      mark={MARK}
      title="A site's visitors and deploys, live in the terminal."
      lede="One command opens seven screens: overview, traffic, audience, apps, deploys, studio and live. The one on show is read again every 30 seconds."
      command={RUN}
      note="The studio's own sites, from the live feed."
      stage={<TerminalWindow program={PULSE} frameless />}
      footer={<>
        <p>Your own sites need a key. Write to the studio at <a className="underline" href="mailto:hello@kolkrabbi.io">hello@kolkrabbi.io</a>. With the key after <code className="font-mono">--key</code>, the dashboard shows your sites alone.</p>
        <p className="shrink-0">Node 18 or newer.</p>
      </>}
    />
  )
}
