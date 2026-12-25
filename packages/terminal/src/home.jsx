import { Actions, Art, Banner, Box, Facts, KeyBar, Spark, Tabs } from './tui.jsx'
import { OCTOPUS } from './art/octopus.js'
import { themeOf } from './themes.js'

export const HOME_LAYOUTS = ['dashboard', 'split', 'banner']

const ACTIONS = [
  { key: 'help', label: 'every command', run: 'help' },
  { key: 'keys', label: 'every key', run: 'keys' },
  { key: 'theme', label: 'the themes', run: 'theme' },
  { key: 'tetris', label: 'play Tetris', run: 'tetris' },
  { key: 'life', label: 'the Game of Life', run: 'life' },
  { key: 'matrix', label: 'the rain', run: 'matrix' },
]
const KEYS = [['Option+L', 'close'], ['Option+F', 'whole screen'], ['Tab', 'complete'], ['↑', 'history'], ['Ctrl+C', 'stop']]
const TABS = [{ id: 'home', label: 'Home' }, { id: 'help', label: 'Commands' }, { id: 'theme', label: 'Themes' }, { id: 'keys', label: 'Keys' }]

const bestScores = () => { try { return JSON.parse(localStorage.getItem('kol-cli-best') || '{}') } catch { return {} } }
const WAVE = Array.from({ length: 64 }, (_, i) => Math.sin(i / 5) * 3 + Math.sin(i / 2.3) + 5)

export function TerminalHome({ layout = 'banner', banner = 'Kolkrabbi', font = 'TG Gullhamrar 16', stripes = 'solid', shadow = 'hatch', picture = OCTOPUS, theme, commands = 0, typed = 0, onRun }) {
  const best = bestScores()
  const facts = [
    ['Theme', themeOf(theme)?.name ?? theme, 'on'],
    ['Commands', String(commands)],
    ['Typed', `${typed} lines kept`],
    ['Tetris best', String(best.tetris ?? '-')],
    ['Snake best', String(best.snake ?? '-')],
  ]
  const art = <div className="kol-terminal-home-banner"><Banner text={banner} font={font} stripes={stripes} shadow={shadow} /></div>
  const cut = <div className="kol-terminal-home-banner"><Banner text={banner} font={font} stripes={stripes} shadow={shadow} under={picture} /></div>
  const animal = picture ? <Art text={picture} label="an octopus" /> : null
  if (layout === 'banner') {
    return (
      <section className="kol-terminal-home" aria-label="Home">
        {picture ? cut : art}
        <KeyBar keys={[['help', 'commands'], ['theme', 'themes'], ['tetris', 'play'], ...KEYS.slice(0, 2)]} />
      </section>
    )
  }
  const grid = (
    <div className="kol-terminal-home-grid">
      <Box title="Status"><Facts rows={facts} /></Box>
      <Box title="Quick actions"><Actions items={ACTIONS} onRun={onRun} /></Box>
    </div>
  )
  const panels = animal ? <div className="kol-terminal-home-body">{animal}{grid}</div> : grid
  if (layout === 'split') {
    return (
      <section className="kol-terminal-home" aria-label="Home">
        <Box title={banner.toLowerCase()} accent>
          {art}
          <Spark values={WAVE} width={48} height={2} label="activity" />
        </Box>
        {panels}
        <KeyBar keys={KEYS} />
      </section>
    )
  }
  return (
    <section className="kol-terminal-home" aria-label="Home">
      <Box title={banner.toLowerCase()}><Tabs items={TABS} active="home" onPick={(id) => id !== 'home' && onRun?.(id)} /></Box>
      {art}
      {panels}
      <KeyBar keys={KEYS} />
    </section>
  )
}
