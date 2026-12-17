import { Rail, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'Docked'
export const text = 'With `mode="docked"` it is always at its edge, as in an editor.'
export const height = 384

export default function RailDocked() {
  return (
    <div className="flex h-64 w-full overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08">
      <Rail mode="docked" side="left" aria-label="Library" header={<RailHeader docked title="Library" subtitle="12" />} className="w-56">
        <p className="kol-ui-body m-0 px-4 text-body">Fonts, colours and pictures used in this file.</p>
      </Rail>
      <div className="flex-1" />
    </div>
  )
}
