import { ChessAutopsyRow } from '@kolkrabbi/kol-chess'

export const stage = 'sm'

export default function ChessAutopsyRowPreview() {
  return (
    <ChessAutopsyRow
      className="w-full"
      moveNumber={4}
      san="Ba4"
      mine
      betterSibling={{ san: 'Bxc6', scorePct: 61, games: 212 }}
      games={1840}
      scorePct={52.3}
      drop={-3.4}
    />
  )
}

export function examples() {
  return <ChessAutopsyRow className="w-full" moveNumber={4} san="Nf6" games={1610} scorePct={47.9} drop={0.2} />
}
