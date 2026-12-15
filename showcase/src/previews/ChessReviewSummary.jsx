import { ChessReviewSummary } from '@kolkrabbi/kol-chess'

export const stage = 'sm'

export default function ChessReviewSummaryPreview() {
  return (
    <ChessReviewSummary
      className="w-full"
      accuracy={{ white: 88.4, black: 81.2 }}
      counts={{ w: { best: 12, excellent: 8, good: 6, book: 4, mistake: 1 }, b: { best: 9, good: 7, book: 4, inaccuracy: 3, blunder: 1 } }}
    />
  )
}
