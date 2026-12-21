import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GameArchiveTable } from '@kolkrabbi/kol-chess'
import * as chessData from '../data/sample-games.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import PageHeader from './PageHeader'
import { queueGame } from '../lib/gameHandoff'
import PasteGame from './PasteGame'
import QueryConsole from './QueryConsole'
import LearnTab from './LearnTab'

const PAGE_TABS = [
  { id: 'query', label: 'Query' },
  { id: 'browse', label: 'Browse' },
  { id: 'learn', label: 'Learn' },
]

export default function DatabasePage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('query')
  const [lessonSql, setLessonSql] = useState(null)

  const loadOnBoard = (game) => {
    queueGame(game)
    navigate('/b/analysis')
  }

  return (
    <div className="kol-page">
      <PageHeader
        title="Database"
        tabs={PAGE_TABS}
        tab={tab}
        onTabChange={setTab}
        action={tab === 'browse' && <PasteGame onLoad={loadOnBoard} />}
      />
      <div className="max-w-[var(--kol-content-canvas)]">
      <div className={tab === 'browse' ? '' : 'hidden'}>
        <p className="kol-mono-12 text-fg-64 mb-4">
          {chessData.getManifest().totalGames.toLocaleString('en')} games pulled monthly from the chess.com API by{' '}
          <a
            href="https://github.com/Tor-Grimsson/kol-ds/tree/main/packages/scrape"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1"
          >
            kol-scrape
            <IconLoader name="external-link" size={12} />
          </a>{' '}
          → monthly JSON shards on the CDN.
        </p>
        <GameArchiveTable chessData={chessData} onGameLoad={loadOnBoard} />
      </div>
      <div className={tab === 'query' ? '' : 'hidden'}>
        <QueryConsole lessonSql={lessonSql} onLessonConsumed={() => setLessonSql(null)} />
      </div>
      <div className={tab === 'learn' ? '' : 'hidden'}>
        <LearnTab
          onTry={(sql) => {
            setLessonSql(sql)
            setTab('query')
          }}
        />
      </div>
      </div>
    </div>
  )
}
