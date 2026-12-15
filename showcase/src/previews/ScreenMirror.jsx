import { ScreenMirror } from '@kolkrabbi/kol-shell'

const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

export default function ScreenMirrorPreview() {
  return <Phone><ScreenMirror /></Phone>
}
