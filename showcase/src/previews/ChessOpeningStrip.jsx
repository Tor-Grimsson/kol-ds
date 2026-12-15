import { ChessOpeningStrip } from '@kolkrabbi/kol-chess'

export const stage = 'sm'

export default function ChessOpeningStripPreview() {
  return <ChessOpeningStrip eco="C60" name="Ruy Lopez" status="in book" />
}

export function examples() {
  return <ChessOpeningStrip status="out of book" />
}
