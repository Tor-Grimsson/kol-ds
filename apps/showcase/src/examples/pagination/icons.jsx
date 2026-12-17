import { useState } from 'react'
import { Pagination } from '@kolkrabbi/kol-component'

export const title = 'Arrows only'
export const text = 'Turn off `labels` and `numbers` for a pair of arrows beside a count of your own.'

export default function PaginationIcons() {
  const [page, setPage] = useState(1)
  return (
    <div className="flex items-center gap-3">
      <span className="kol-field-description tabular-nums">Page {page} of 8</span>
      <Pagination size="md" labels={false} numbers={false} page={page} count={8} onChange={setPage} />
    </div>
  )
}
