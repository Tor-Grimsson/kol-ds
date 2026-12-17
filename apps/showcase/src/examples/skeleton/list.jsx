import { Skeleton } from '@kolkrabbi/kol-component'

export const title = 'List'

export default function SkeletonList() {
  return (
    <div className="flex w-72 flex-col gap-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-8" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-10" />
        </div>
      ))}
    </div>
  )
}
