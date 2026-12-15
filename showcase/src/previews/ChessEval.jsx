import { ChessEval } from '@kolkrabbi/kol-chess'

export const stage = 'sm'

export default function ChessEvalPreview() {
  return (
    <ChessEval
      className="w-full"
      score="+0.4"
      depth={18}
      percent={56}
      lines={[
        { score: '+0.4', moves: 'Nf3 Nc6 Bb5 a6 Ba4' },
        { score: '+0.3', moves: 'd4 exd4 Nxd4 Nf6' },
        { score: '+0.1', moves: 'Nc3 Nf6 f4' },
      ]}
    />
  )
}
