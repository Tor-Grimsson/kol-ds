import { useState } from 'react'
import { CodeCell } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function CodeCellPreview() {
  const [sql, setSql] = useState("SELECT opponent, count(*) AS games\nFROM games\nWHERE result = 'win'\nGROUP BY opponent\nORDER BY games DESC\nLIMIT 10")
  return <CodeCell value={sql} onChange={setSql} className="w-full" />
}
