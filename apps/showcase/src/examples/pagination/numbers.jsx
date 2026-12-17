import { useState } from 'react'
import { Pagination } from '@kolkrabbi/kol-component'

export const title = 'Few pages'
export const text = 'Every page shows when there are only a few.'

export default function PaginationNumbers() {
  const [page, setPage] = useState(2)
  return <Pagination size="md" page={page} count={5} siblings={2} onChange={setPage} />
}
