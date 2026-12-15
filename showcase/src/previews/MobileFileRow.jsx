import { MobileFileRow } from '@kolkrabbi/kol-component'

export default function MobileFileRowPreview() {
  return (
    <div className="flex w-[396px] flex-col gap-[17px]">
      <MobileFileRow glyph="desktop" name="Poster, spring" sub="Drafts" starred onClick={() => {}} onLongPress={() => {}} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-[396px] flex-col gap-[17px]">
      <MobileFileRow folder name="↳  Posters" onClick={() => {}} />
    </div>
  )
}
