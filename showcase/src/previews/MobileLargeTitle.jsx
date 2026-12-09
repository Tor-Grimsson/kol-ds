import { MobileLargeTitle } from '@kolkrabbi/kol-component'

/* kol-fxr's phone title (plan-2026-12-08-ds-owns-the-ui 3.2), and muted while a card stands over the screen */
export default function MobileLargeTitlePreview() {
  return <div className="flex flex-col gap-4"><MobileLargeTitle>Recents</MobileLargeTitle><MobileLargeTitle muted>Recents</MobileLargeTitle></div>
}
