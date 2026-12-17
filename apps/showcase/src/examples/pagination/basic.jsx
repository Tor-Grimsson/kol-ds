import { useState } from 'react'
import { Pagination } from '@kolkrabbi/kol-component'

export default function PaginationBasic() {
  const [page, setPage] = useState(2)
  return <Pagination size="md" page={page} count={12} onChange={setPage} />
}
