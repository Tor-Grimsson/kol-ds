import { MobileLargeTitle } from '@kolkrabbi/kol-component'

export default function MobileLargeTitlePreview() {
  return <div className="flex flex-col gap-4"><MobileLargeTitle>Recents</MobileLargeTitle></div>
}

export function examples() {
  return <div className="flex flex-col gap-4"><MobileLargeTitle muted>Recents</MobileLargeTitle></div>
}
