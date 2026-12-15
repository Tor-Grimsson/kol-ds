import { ChessPiece } from '@kolkrabbi/kol-chess'

export const stage = 'hug'

const PIECES = [
  { piece: 'king', color: 'white' },
  { piece: 'queen', color: 'black' },
  { piece: 'knight', color: 'white' },
  { piece: 'bishop', color: 'black' },
  { piece: 'rook', color: 'white' },
]

export default function ChessPiecePreview() {
  const { piece, color } = PIECES[0]
  return <ChessPiece piece={piece} color={color} size={72} />
}

export function examples() {
  return (
    <>
      {PIECES.slice(1).map(({ piece, color }) => (
        <ChessPiece key={`${color}-${piece}`} piece={piece} color={color} size={72} />
      ))}
    </>
  )
}
