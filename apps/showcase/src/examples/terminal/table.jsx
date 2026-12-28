import { Box, Meter, Spark, TuiTable } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Table'
export const text = 'TuiTable lights the row at `lit`. Meter is a bar of blocks, Spark a line of dots.'
export const height = 384

const ROWS = [['notes.md', '4 KB', 'today'], ['scale.txt', '1 KB', 'yesterday'], ['octopus.ans', '38 KB', 'Monday']]
const LOAD = Array.from({ length: 64 }, (_, i) => Math.sin(i / 5) * 3 + Math.sin(i / 2.3) + 5)

export default function Example() {
  return (
    <div className="kol-terminal" data-variant="inline" data-open="true">
      <div className="kol-terminal-body flex flex-col gap-3">
        <Box title="Files"><TuiTable columns={['Name', 'Size', 'Changed']} rows={ROWS} lit={1} /></Box>
        <Box title="Space"><Meter value={43} max={100} width={32} label="43%" /></Box>
        <Box title="Load"><Spark values={LOAD} width={48} height={2} label="activity" /></Box>
      </div>
    </div>
  )
}
