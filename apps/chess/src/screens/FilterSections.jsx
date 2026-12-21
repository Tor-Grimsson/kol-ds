import { MenuDropdown, LabeledControl, LabeledControlSection, Switch } from '@kolkrabbi/kol-component'
import { ALL, facetsOf } from '../lib/games.js'

const COLOURS = [{ value: ALL, label: 'Both colours' }, { value: 'white', label: 'White' }, { value: 'black', label: 'Black' }]

export default function FilterSections({ games, filter, onChange, rated = true }) {
  const { months, timeClasses } = facetsOf(games ?? [])
  const set = (key) => (value) => onChange({ ...filter, [key]: value })
  const monthOptions = (all) => [{ value: ALL, label: all }, ...months.map((m) => ({ value: m, label: m }))]
  return (
    <>
      <LabeledControlSection variant="editor" label="Time class">
        <MenuDropdown fused={false} size="xs" ariaLabel="Time class" value={filter.timeClass} onChange={set('timeClass')}
          options={[{ value: ALL, label: 'All time classes' }, ...timeClasses.map((t) => ({ value: t, label: t }))]} />
      </LabeledControlSection>
      <LabeledControlSection variant="editor" label="Date range">
        <LabeledControl horizontal label="From"><MenuDropdown fused={false} size="xs" ariaLabel="From" value={filter.from} onChange={set('from')} options={monthOptions('First month')} /></LabeledControl>
        <LabeledControl horizontal label="To"><MenuDropdown fused={false} size="xs" ariaLabel="To" value={filter.to} onChange={set('to')} options={monthOptions('Last month')} /></LabeledControl>
      </LabeledControlSection>
      <LabeledControlSection variant="editor" label="Colour">
        <MenuDropdown fused={false} size="xs" ariaLabel="Colour" value={filter.colour} onChange={set('colour')} options={COLOURS} />
      </LabeledControlSection>
      {rated && (
        <LabeledControlSection variant="editor" label="Rated only" end={<Switch size="sm" checked={filter.rated} onChange={set('rated')} aria-label="Rated only" />} />
      )}
    </>
  )
}
