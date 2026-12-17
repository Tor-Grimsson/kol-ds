import { Skeleton } from '@kolkrabbi/kol-component'

export const title = 'Table'
export const text = 'Rows of a Table while they load, one bar for each cell.'

export default function SkeletonTable() {
  return (
    <div className="flex w-full max-w-md flex-col">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-4 py-2.5">
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-12" />
        </div>
      ))}
    </div>
  )
}
