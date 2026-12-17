import { Skeleton } from '@kolkrabbi/kol-component'

export const title = 'Avatar'
export const text = 'A person while they load, as an Avatar beside a name and a line.'

export default function SkeletonAvatar() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  )
}
