import { ScreenMirror } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

/* kol-fxr's Mirror tab (plan-2026-12-08-ds-owns-the-ui 3.2) */
export default function ScreenMirrorPreview() {
  return <Phone><ScreenMirror /></Phone>
}
