import { SettingsScaffold, SettingsLinks, SettingsColophon } from '@kolkrabbi/kol-shell'
import { ThemeToggle } from '@kolkrabbi/kol-framework'
import { LabeledControl, LabeledControlSection } from '@kolkrabbi/kol-component'

const TABS = [
  {
    value: 'settings',
    label: 'Settings',
    title: 'Settings',
    subtitle: 'Appearance and shortcuts for this browser.',
  },
  {
    value: 'about',
    label: 'About',
    row: 'layout',
    title: 'About',
    subtitle: '27,200 chess.com games, analysed in the browser.',
  },
]

const LINKS = [
  { label: 'REPO', url: 'https://github.com/Tor-Grimsson/kol-chess' },
  { label: 'CHESS SET', url: 'https://ui.kolkrabbi.io/sets/chess-apparatus' },
  { label: 'WRITE-UP', url: 'https://kolkrabbi.io/stack/27200-chess-games' },
]

const SHORTCUTS = [
  ['⌥1, ⌥2', 'Overview — the mark and the first step both go home'],
  ['⌥3 — ⌥8', 'Board, Play, Database, Statistics, Insights, The bot, in rail order'],
  [',', 'Settings — press again to go back where you were'],
  ['Rail edge', 'Drag it open to reveal the nav labels'],
]

export default function SettingsPage() {
  return (
    <SettingsScaffold
      tabs={TABS}
      defaultTab="settings"
      header={{ voice: 'mono', size: 'sm' }}
      themeToggle={<ThemeToggle variant="button" fill="subtle" size="xs" label={false} />}
      renderContent={(tab) =>
        tab === 'about' ? (
          <LabeledControlSection label="ABOUT">
            <SettingsLinks links={LINKS} />
            <SettingsColophon className="mt-6" />
          </LabeledControlSection>
        ) : (
          <LabeledControlSection label="KEYBOARD">
            {SHORTCUTS.map(([keys, what]) => (
              <LabeledControl key={keys} label={keys} align="fill">
                <span className="kol-mono-12 text-fg-64">{what}</span>
              </LabeledControl>
            ))}
          </LabeledControlSection>
        )
      }
    />
  )
}
