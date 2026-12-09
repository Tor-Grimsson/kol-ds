import { MobileLargeTitle } from '@kolkrabbi/kol-component'
import { MobileScreen } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

/* kol-fxr's phone screen (plan-2026-12-08-ds-owns-the-ui 3.2): the 47 left for the status bar, the body under it */
export default function MobileScreenPreview() {
  return <Phone><MobileScreen><MobileLargeTitle className="absolute top-[58px] left-[22px]">Recents</MobileLargeTitle></MobileScreen></Phone>
}
