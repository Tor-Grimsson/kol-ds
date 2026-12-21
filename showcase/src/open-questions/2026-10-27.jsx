import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import { Button } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const meta = {
  round: 20,
  date: '2026-10-27',
  title: 'One row geometry for both nav rails',
  status: 'answered',
}

const ink = { color: 'var(--kol-oq-96)' }

function AppRow({ icon, label, chevron, depth = 0, children }) {
  return (
    <div className="flex items-center gap-3 w-full overflow-hidden shrink-0" style={depth ? { paddingLeft: depth * 38 } : undefined}>
      {icon ? <Button iconOnly={icon} iconSize={20} variant="ghost" size={depth ? 'sm' : 'md'} className="shrink-0" style={ink} aria-label={label} /> : null}
      {children ?? <span className="kol-helper-12 uppercase text-oq-96 flex-1 min-w-0 truncate">{label}</span>}
      {chevron && <Button iconOnly={chevron} iconSize={16} variant="ghost" size="xs" className="shrink-0" style={ink} aria-label={`${label} sub categories`} />}
    </div>
  )
}

function Frame({ width, children }) {
  return (
    <div className="kol-shell-rail bg-surface-primary border border-fg-08 rounded overflow-hidden" style={{ width, maxWidth: '100%' }}>
      {children}
    </div>
  )
}

function AppCurrent() {
  return (
    <Frame width={380}>
      <div className="flex flex-col items-start pt-4 pb-4 px-2 gap-2">
        <AppRow icon="library" label="Library" />
        <AppRow icon="globe" label="Labs" chevron="chevron-right" />
        <AppRow icon="refresh" label="Randomiser" />
      </div>
    </Frame>
  )
}

function SiteCurrent() {
  const glyph = (name) => (
    <span className="kol-sidenav-hop-icon inline-flex items-center justify-center w-5 h-5 shrink-0" aria-hidden="true"><IconLoader name={name} size={16} /></span>
  )
  const leaf = 'kol-sidenav-link kol-helper-10 block relative py-[4px] pl-[calc(var(--kol-pad-chrome-x)+2rem)] pr-6 no-underline text-strong'
  return (
    <Frame width={320}>
      <div className="pt-4 pb-4">
        <ul className="kol-sidenav-tree flex flex-col gap-[2px]">
          <li className="relative"><a className="kol-sidenav-hop kol-helper-12 text-emphasis no-underline">{glyph('nav-home')}<span className="kol-sidenav-hop-label flex-1 min-w-0">Home</span></a></li>
          <li className="relative">
            <a className="kol-sidenav-hop kol-helper-12 text-emphasis no-underline">{glyph('book-open')}<span className="kol-sidenav-hop-label flex-1 min-w-0">Research</span></a>
            <span className="kol-sidenav-hop-caret text-emphasis -rotate-90"><IconLoader name="chevron-down" size={12} /></span>
          </li>
          <li className="relative">
            <a className="kol-sidenav-hop kol-helper-12 text-emphasis no-underline is-active">{glyph('drop')}<span className="kol-sidenav-hop-label flex-1 min-w-0">Kolkrabbi</span></a>
            <span className="kol-sidenav-hop-caret text-emphasis"><IconLoader name="chevron-down" size={12} /></span>
            <ul className="kol-sidenav-list">
              <li>
                <div className="kol-sidenav-group kol-helper-10 uppercase text-subtle">Identity</div>
                <ul className="kol-sidenav-list">
                  {['Moods', 'Colour', 'Type', 'Visual treatment'].map((l) => <li key={l}><a className={leaf}>{l}</a></li>)}
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </Frame>
  )
}

function SiteProposed() {
  const page = (l) => (
    <div key={l} className="flex h-[26px] items-center w-full" style={{ paddingLeft: 44 }}>
      <span className="kol-helper-10 text-strong truncate">{l}</span>
    </div>
  )
  return (
    <Frame width={320}>
      <div className="flex flex-col items-start pt-4 pb-4 px-2 gap-2">
        <AppRow icon="nav-home" label="Home" />
        <AppRow icon="book-open" label="Research" chevron="chevron-right" />
        <AppRow icon="drop" label="Kolkrabbi" chevron="chevron-down" />
        <div className="kol-rail-group flex w-full flex-col items-start gap-1">
          <div className="flex h-[26px] items-center w-full" style={{ paddingLeft: 44 }}>
            <span className="kol-helper-10 uppercase text-subtle">Identity</span>
          </div>
          {['Moods', 'Colour', 'Type', 'Visual treatment'].map(page)}
        </div>
      </div>
    </Frame>
  )
}

const SPECIMENS = [
  { id: 'site', title: 'site (today)', lede: 'NavRail preset="site", SideNav carried class-for-class. CSS padding 20 left, 40 right; the glyph 16 in a 20 span at 20; the chevron a bare 12 glyph pinned 12 from the edge; pages on the chrome inset (24); rows on a 2 gap.', node: <SiteCurrent /> },
  { id: 'proposed', title: 'site (proposed, rejected)', lede: 'Rejected: it made site look like app, and the pages spread too far apart. The site tree on the app row: the same step, glyph, label column and chevron button as app, the group and its pages on the label column at the expanded step (26, 4 gap). Copy and ink unchanged; only the box moves.', node: <SiteProposed /> },
  { id: 'app', title: 'app (today, the reference)', lede: 'NavRail preset="app". 32px buttons in an 8px pad; the glyph 14 in, the chevron a 16 glyph in its own 32 button, 16 from the edge; rows on an 8 gap.', node: <AppCurrent /> },
]

export default function OpenQuestionsRound20() {
  usePageMeta({ tags: [], related: [] })
  return (
    <div className="flex flex-col gap-10 pb-24">
      <DocHeader
        eyebrow="Open questions · Round 20 · 2026-10-27"
        title="One row geometry for both nav rails"
        lede="Answered 2026-10-27: rejected. The site rail keeps its own look; the ask was only the missing right padding on its chevron. The two presets are two rails under one name: app rows are buttons, site rows are SideNav's CSS, so the glyph, the chevron, the insets and the row gap all differ. The recommendation is the site tree on the app row. Nothing changes in the packages until you pick."
      />
      <DocSection id="specimens" title="Side by side" lede="Each is the rail's own markup and classes, at its own width (app 380, site 320).">
        <div className="flex flex-wrap items-start gap-8">
          {SPECIMENS.map((s) => (
            <div key={s.id} className="flex flex-col gap-3 shrink-0 max-w-full" data-specimen={s.id}>
              <span className="kol-doc-eyebrow">{s.title}</span>
              {s.node}
              <p className="kol-mono-12 text-meta max-w-[380px]">{s.lede}</p>
            </div>
          ))}
        </div>
      </DocSection>
    </div>
  )
}
