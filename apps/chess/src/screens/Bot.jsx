import { useNavigate } from 'react-router-dom'
import { EditorShell, LabeledControlSection, LeftRail, RailResize, TreeRow } from '@kolkrabbi/kol-component'
import { EditorRightRail, RailTop, RightRailTop } from '@kolkrabbi/kol-shell'
import BotPage, { BOT_BLOCKS, blockId } from '../play/BotPage.jsx'
import { setPref, usePrefs } from '../lib/prefs.js'
import AccountChip from './AccountChip.jsx'
import { useFrame } from './Frame.jsx'
import { engineSection, eraRows } from './Play.jsx'
import { scrollTo } from './Stats.jsx'

export default function Bot() {
  const navigate = useNavigate()
  const frame = useFrame()
  const prefs = usePrefs()

  const left = (
    <RailResize token="kol-kolbox-rail-left" side="left">
      <LeftRail variant="editor"
        file={<span className="truncate">How the bot works</span>}
        place="a policy network trained on 27,200 games"
        sections={[{ id: 'sections', label: 'Sections', children: (
          <div className="flex flex-col gap-1 px-2">
            {BOT_BLOCKS.map((label) => <TreeRow list key={label} label={label} onClick={() => scrollTo(blockId(label))} />)}
          </div>
        ) }]}
      />
    </RailResize>
  )

  const right = (
    <RailResize token="kol-kolbox-rail-right" side="right">
      <RailTop.Provider value={<RightRailTop account={<AccountChip />} preview="New game" onPreview={() => navigate(frame.path('play'), { state: { act: 'new', at: Date.now() } })} onExport={() => window.open('https://github.com/Tor-Grimsson/kol-chess', '_blank', 'noreferrer')} />}>
        <EditorRightRail variant="editor">
          <LabeledControlSection variant="editor" label="The bot">
            {eraRows({ year: prefs.year, setYear: (v) => setPref('year', v), band: prefs.band, setBand: (v) => setPref('band', v) })}
          </LabeledControlSection>
          {engineSection(prefs.engineElo, (v) => setPref('engineElo', v))}
        </EditorRightRail>
      </RailTop.Provider>
    </RailResize>
  )

  return (
    <EditorShell docked left={left} right={right}>
      <div className="h-full overflow-y-auto p-6" data-b-region="bot">
        <BotPage />
      </div>
    </EditorShell>
  )
}
