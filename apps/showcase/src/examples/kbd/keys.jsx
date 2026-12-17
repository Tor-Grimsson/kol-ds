import { KbdKeys } from '@kolkrabbi/kol-component'

export const title = 'Shortcut'
export const text = 'Pass the shortcut as one string.'

export default function KbdShortcut() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <KbdKeys keys="⌘K" />
      <KbdKeys keys="⌘⇧S" />
    </div>
  )
}
