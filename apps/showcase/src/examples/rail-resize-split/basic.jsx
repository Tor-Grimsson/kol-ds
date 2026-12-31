import { NavRow, RailResizeSplit } from '@kolkrabbi/kol-component'

export const fill = true

const rows = (names, icon) => <div className="flex flex-col p-2">{names.map((n) => <NavRow key={n} icon={icon} label={n} />)}</div>

export default function Example() {
  return (
    <div className="h-[286px] w-60 bg-surface-secondary [--kol-showcase-split-h:120px]">
      <RailResizeSplit token="kol-showcase-split">
        {rows(['Page 1', 'Page 2', 'Page 3', 'Page 4'], 'file')}
        {rows(['Title', 'Picture', 'Ground', 'Frame', 'Guides'], 'layers')}
      </RailResizeSplit>
    </div>
  )
}
