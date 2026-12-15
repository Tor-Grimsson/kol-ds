import { useState } from 'react'
import { ChessBoardWithSidebar } from '@kolkrabbi/kol-chess'
import { TabsRow } from '@kolkrabbi/kol-component'
import { COLUMN_TABS } from './ChessSidebar.jsx'
import * as chessData from '../demo-data/chess.js'

export const stage = 'full'

export default function ChessBoardWithSidebarPreview() {
  return <ChessBoardWithSidebar chessData={chessData} />
}

export function examples() {
  const [tab, setTab] = useState('moves')
  return (
    <div className="flex w-full flex-col gap-4">
      <TabsRow tabs={COLUMN_TABS} value={tab} onChange={setTab} />
      <ChessBoardWithSidebar chessData={chessData} tabs={COLUMN_TABS} tab={tab} />
    </div>
  )
}
