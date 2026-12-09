import { EditorRightRail, RailTop, RightRailTop, RAIL_ZOOM } from '@kolkrabbi/kol-shell'
import { AccountMenu, Dropdown } from '@kolkrabbi/kol-component'

/* An editor's right rail (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.4): the screen's top through RailTop (the account,
   play and Export, Design and Prototype with the zoom), then a selection's header and its rows */
export default function EditorRightRailPreview() {
  const top = (
    <RightRailTop account={<AccountMenu compact initial="K" name="Account" />}
      zoom={<Dropdown variant="kolbox" tone="grey" ariaLabel="Zoom" value="100%" options={['50%', '100%', '200%']} className={RAIL_ZOOM} />} />
  )
  return (
    <div className="flex h-[480px] justify-end">
      <RailTop.Provider value={top}>
        <EditorRightRail title="Rectangle" titleMenu>
          <p className="px-4 py-3">The selection's sections</p>
        </EditorRightRail>
      </RailTop.Provider>
    </div>
  )
}
