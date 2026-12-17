import { KbdKeys } from '@kolkrabbi/kol-component'

export default function KbdBasic() {
  return (
    <div className="flex flex-col items-center gap-4">
      <KbdKeys keys="⌘⇧⌥⌃" />
      <KbdKeys keys="Ctrl+B" />
    </div>
  )
}
