import { MobileLargeTitle } from '@kolkrabbi/kol-component'
import { MobileScreen } from '@kolkrabbi/kol-shell'

const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

export default function MobileScreenPreview() {
  return <Phone><MobileScreen><MobileLargeTitle className="absolute top-[58px] left-[22px]">Recents</MobileLargeTitle></MobileScreen></Phone>
}
