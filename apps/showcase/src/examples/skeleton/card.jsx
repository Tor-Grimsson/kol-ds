import { Skeleton } from '@kolkrabbi/kol-component'

export const title = 'Card'

export default function SkeletonCard() {
  return (
    <div className="flex w-60 flex-col gap-3">
      <Skeleton className="aspect-video w-full rounded-[var(--kol-radius-12)]" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  )
}
