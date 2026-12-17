import { Skeleton } from '@kolkrabbi/kol-component'

export const title = 'Form'
export const text = 'Fields while they load: a label, the field and its button, as a Field draws them.'

export default function SkeletonForm() {
  return (
    <div className="flex w-72 flex-col gap-4">
      {[0, 1].map((i) => (
        <div key={i} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-8 w-full rounded-[var(--kol-radius-8)]" />
        </div>
      ))}
      <Skeleton className="h-8 w-20 rounded-[var(--kol-radius-8)]" />
    </div>
  )
}
