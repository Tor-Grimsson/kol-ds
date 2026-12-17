import { Progress } from '@kolkrabbi/kol-component'

export const title = 'Label'
export const text = 'Its name over it and how far it is at the right.'

export default function ProgressLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <div className="kol-field-label flex justify-between">
        <span>Upload progress</span>
        <span className="text-meta">56%</span>
      </div>
      <Progress value={56} ariaLabel="Upload progress" />
    </div>
  )
}
