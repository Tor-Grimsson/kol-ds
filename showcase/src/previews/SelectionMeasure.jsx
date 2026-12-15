import { SelectionMeasure } from '@kolkrabbi/kol-shell'

export default function SelectionMeasurePreview() {
  return (
    <div className="p-10">
      <SelectionMeasure width={754} height={771} label="Orbit field">
        <div className="w-[240px] h-[160px] rounded-[var(--kol-app-list-r)] bg-oq-08" />
      </SelectionMeasure>
    </div>
  )
}
