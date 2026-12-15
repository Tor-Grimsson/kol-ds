import { useState } from 'react'
import { Chess } from 'chess.js'
import { ChessBoard } from '@kolkrabbi/kol-chess'

export const stage = 'md'

const START_FEN = 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3'

export const sizes = ['fluid', 'mobile', 'tablet', 'desktop']

export default function ChessBoardPreview({ size = 'fluid' }) {
  const [fen, setFen] = useState(START_FEN)
  const [lastMove, setLastMove] = useState({ from: 'f1', to: 'b5' })

  const handleMove = ({ from, to, promotion }) => {
    const chess = new Chess(fen)
    const move = chess.move({ from, to, promotion })
    if (!move) return
    setFen(chess.fen())
    setLastMove({ from: move.from, to: move.to })
  }

  return (
    <ChessBoard
      fen={fen}
      size={size}
      orientation="white"
      lastMove={lastMove}
      boardTheme="green-white"
      interactive
      onMove={handleMove}
    />
  )
}

const PROMOTION_FEN = '4k3/1P6/8/8/8/8/8/4K3 w - - 0 1'

export function examples({ size = 'fluid' }) {
  const [fen, setFen] = useState(PROMOTION_FEN)
  const handleMove = ({ from, to, promotion }) => {
    const chess = new Chess(fen)
    try { chess.move({ from, to, promotion }) } catch { return }
    setFen(chess.fen())
  }
  return (
    <div className="flex w-full flex-col gap-2">
      <span className="kol-mono-12 text-meta">Push the pawn to b8: the board asks for the piece</span>
      <ChessBoard fen={fen} size={size} orientation="white" interactive onMove={handleMove} />
    </div>
  )
}
