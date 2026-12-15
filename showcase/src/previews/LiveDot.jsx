import { LiveDot } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export default function LiveDotPreview() {
  return <LiveDot count={8} label="active visitors" />
}

export function examples() {
  return (
    <div className="flex flex-col gap-4">
      <LiveDot count={0} label="active visitors" live={false} />
    </div>
  )
}
