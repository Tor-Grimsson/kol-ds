import manifest from '../extension/manifest.json'
import { Table } from '@kolkrabbi/kol-component'
import { A, C, Frame, K, Muted, Rule, Section, Steps, Title } from './Page.jsx'
import { Api, Console, Lines, NotesSection, Options, Quickstart, Recipes } from './sections.jsx'

const VERSION = manifest.version
const ZIP = `vcap-${VERSION}.zip`
const REPO = 'https://github.com/Tor-Grimsson/kol-ds/tree/main/apps/vcap'
const REPO_TEXT = 'github.com/Tor-Grimsson/kol-ds'

const GROUPS = [
  { label: 'setup', items: [{ label: 'download', id: 'download' }, { label: 'install', id: 'install' }, { label: 'source', id: 'source' }] },
  { label: 'settings', items: ['quickstart', 'api', 'options', 'hotkey', 'recipes', 'notes'].map((id) => ({ label: id, id })) },
  { label: 'links', items: [
    { label: 'vcap', href: 'https://vcap.kolkrabbi.io', self: true },
    { label: 'github', href: REPO },
    { label: 'kolkrabbi', href: 'https://kolkrabbi.io' },
    { label: 'contact', href: 'mailto:kolkrabbi@kolkrabbi.io' },
  ] },
]

const LINKS = [
  ['vcap', 'https://vcap.kolkrabbi.io', 'vcap.kolkrabbi.io', "the landing page you're on. hosted on vercel, packages the extension into a versioned zip on every deploy."],
  ['github', REPO, REPO_TEXT, 'source. issues, pull requests, release tags.'],
  ['kolkrabbi', 'https://kolkrabbi.io', 'kolkrabbi.io', 'kolkrabbi vinnustofa — the studio behind vcap and the rest of the kol- toolchain.'],
  ['contact', 'mailto:kolkrabbi@kolkrabbi.io', 'kolkrabbi@kolkrabbi.io', 'questions, bugs, feature ideas. direct line.'],
].map(([id, href, address, about]) => ({ id, href, address, about }))
const LINK_COLUMNS = [
  { header: 'name', accessor: 'id', render: (r) => <a href={r.href} {...(r.href.startsWith('http') && { target: '_blank', rel: 'noopener' })} className="vcap-link font-medium text-surface-on-primary">{r.id}</a> },
  { header: 'address', accessor: 'address', wrap: true },
  { header: 'notes', accessor: 'about', wrap: true },
]

export default function App() {
  return (
    <Frame version={VERSION} groups={GROUPS}>
      <Title line="skinless tab recording, driven from the devtools console.">vcap</Title>
      <Section id="download">
        <div className="mt-2.5 mb-6 flex flex-col gap-2">
          <a href={`/vcap/${ZIP}`} download className="self-start rounded-[2px] border border-(--vcap-accent) px-5 py-3.5 text-[14px] font-medium tracking-[0.02em] text-(--vcap-accent) no-underline">[download] {ZIP}</a>
          <Muted>chromium extension — unpacked install. chrome, edge, brave, arc, vivaldi, opera.</Muted>
        </div>
      </Section>
      <Section id="install">
        <Steps>
          <li>unzip the downloaded archive</li>
          <li>open <C>chrome://extensions</C>, toggle <em>developer mode</em> on, click <strong>load unpacked</strong>, and select the unzipped <C>vcap/</C> folder</li>
          <li>open <C>chrome://extensions/shortcuts</C> and confirm the hotkey is set (default <K>⌘⇧V</K> on mac, <K>ctrl⇧V</K> elsewhere)</li>
        </Steps>
      </Section>
      <Section id="source">
        <Lines title="source" rows={[
          <>github: <A href={REPO}>{REPO_TEXT}</A></>,
          'issues, pull requests, and feature discussion live on the repo',
          <>console reference: <C>vcap.help()</C> inside any devtools console after install</>,
        ]} />
      </Section>
      <Console />
      <Rule />
      <Quickstart />
      <Api />
      <Options />
      <Section id="hotkey">
        <p className="my-2 mb-3">default binding: <K>⌘⇧V</K> on mac, <K>ctrl⇧V</K> elsewhere.</p>
        <Muted>rebinding lives in chrome's native shortcut manager — it's authoritative, so vcap doesn't try to reimplement it. paste <C>chrome://extensions/shortcuts</C> into the address bar (chrome-scheme urls can't be linked from web pages) and edit the binding there.</Muted>
      </Section>
      <Recipes />
      <NotesSection />
      <Rule />
      <Section title="links">
        <Table variant="simple" width="column" caption="links" columns={LINK_COLUMNS} rows={LINKS} />
      </Section>
    </Frame>
  )
}
