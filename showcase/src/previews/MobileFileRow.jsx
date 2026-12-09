import { MobileFileRow } from '@kolkrabbi/kol-component'

/* kol-fxr's file and folder rows (plan-2026-12-08-ds-owns-the-ui 3.2); a held press asks for the row's menu */
export default function MobileFileRowPreview() {
  return (
    <div className="flex w-[396px] flex-col gap-[17px]">
      <MobileFileRow glyph="desktop" name="Poster, spring" sub="Drafts" starred onClick={() => {}} onLongPress={() => {}} />
      <MobileFileRow folder name="↳  Posters" onClick={() => {}} />
    </div>
  )
}
