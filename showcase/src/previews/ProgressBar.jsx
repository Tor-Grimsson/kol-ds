import { ProgressBar } from '@kolkrabbi/kol-component'

export const stage = 'sm'
export const variants = ['default']

export default function ProgressBarPreview({ variant = 'default' }) {
  return (
    <div className="flex w-64 flex-col gap-4">
      <ProgressBar value={3} max={7} caption={(v, m) => `${v}/${m} done`} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-64 flex-col gap-4">
      <ProgressBar value={7} max={7} tone="success" caption />
      <ProgressBar value={40} />
    </div>
  )
}
