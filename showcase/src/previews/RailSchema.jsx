import { RailSchema } from '@kolkrabbi/kol-component'

export const stage = 'sm'

const TABLES = [
  { name: 'games', columns: [
    { name: 'played_at', type: 'TIMESTAMP' },
    { name: 'rated', type: 'BOOLEAN' },
    { name: 'color', type: 'VARCHAR' },
    { name: 'result', type: 'VARCHAR' },
    { name: 'player_rating', type: 'BIGINT' },
    { name: 'opponent', type: 'VARCHAR' },
  ] },
]

export default function RailSchemaPreview() {
  return <div className="w-60"><RailSchema tables={TABLES} onColumn={() => {}} /></div>
}
