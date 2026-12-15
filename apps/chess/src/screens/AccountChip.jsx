import { AccountMenu, Tooltip } from '@kolkrabbi/kol-component'
import { getSampleGames } from '../data/sample-games.js'

const PLAYER = getSampleGames()[0]?.player?.username ?? 'Account'

export default function AccountChip() {
  return <Tooltip asChild label="Account"><span className="flex"><AccountMenu compact initial={PLAYER[0].toUpperCase()} name={PLAYER} /></span></Tooltip>
}
