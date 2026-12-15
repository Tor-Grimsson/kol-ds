import { TableColumnSummary, summarizeColumn } from '@kolkrabbi/kol-component'

export const stage = 'sm'

const RATINGS = [929, 1012, 1088, 1104, 1150, 1163, 1201, 1240, 1302, 1415]
const RESULTS = ['win', 'win', 'loss', 'win', 'draw', 'loss', 'win', 'win', 'loss', 'win']

export default function TableColumnSummaryPreview() {
  return <div className="w-48"><TableColumnSummary name="player_rating" type="BIGINT" summary={summarizeColumn(RATINGS)} sort="desc" onSort={() => {}} onGroup={() => {}} /></div>
}

export function examples() {
  return <div className="w-48"><TableColumnSummary name="result" type="VARCHAR" summary={summarizeColumn(RESULTS)} onSort={() => {}} onGroup={() => {}} onValue={() => {}} /></div>
}
