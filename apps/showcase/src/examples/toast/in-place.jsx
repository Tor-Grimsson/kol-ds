import { Toast } from '@kolkrabbi/kol-component'

export const title = 'In place'
export const text = 'The Toast itself, with and without its link.'

export default function ToastInPlace() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Toast message="Saved" action="Show in Files" />
      <Toast message="Two glyphs have no outline" />
    </div>
  )
}
