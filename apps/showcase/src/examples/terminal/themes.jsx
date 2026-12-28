import { useState } from 'react'
import { MenuDropdown } from '@kolkrabbi/kol-component'
import { Banner, Box, Facts, KeyBar, THEMES, themeOf } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Themes'
export const text = 'Seven themes, listed in `THEMES`. Set the first with `theme` on TerminalRail; `theme tui` in the window changes it.'
export const height = 384

export default function Example() {
  const [theme, setTheme] = useState('tui')
  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <MenuDropdown size="md" className="w-48" value={theme} onChange={setTheme} options={THEMES.map(({ id, name }) => ({ value: id, label: name }))} />
      <div className="kol-terminal" data-variant="inline" data-open="true" data-terminal-theme={theme}>
        <div className="kol-terminal-body flex flex-col gap-3">
          <Banner text="KOL" />
          <Box title="Status"><Facts rows={[['Theme', themeOf(theme).name, 'on'], ['Colours', themeOf(theme).line]]} /></Box>
          <KeyBar keys={[['help', 'commands'], ['theme', 'themes'], ['tetris', 'play']]} />
        </div>
      </div>
    </div>
  )
}
