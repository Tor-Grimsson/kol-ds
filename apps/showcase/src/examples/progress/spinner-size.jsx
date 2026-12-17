import { Spinner } from '@kolkrabbi/kol-component'

export const title = 'Spinner size'

export default function SpinnerSize() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size={12} />
      <Spinner />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  )
}
