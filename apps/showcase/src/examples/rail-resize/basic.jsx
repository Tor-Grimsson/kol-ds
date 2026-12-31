import { NavRow, Rail, RailResize } from '@kolkrabbi/kol-component'

export const fill = true

export default function Example() {
  return (
    <div className="flex h-[286px] w-full [--kol-showcase-rail-w:220px]">
      <RailResize token="kol-showcase-rail" side="left">
        <Rail mode="docked" side="left" aria-label="Layers">
          <NavRow icon="font" label="Title" />
          <NavRow icon="image" label="Picture" />
          <NavRow icon="frame" label="Ground" />
        </Rail>
      </RailResize>
    </div>
  )
}
