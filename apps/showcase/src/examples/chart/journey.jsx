import { JourneyExplorer } from '@kolkrabbi/kol-dashboards'

export const title = 'Journeys'
export const text = 'JourneyExplorer: the paths people take, a step a column. Pick a page to see where they went next.'
export const height = 480

const JOURNEYS = [
  { items: ['/', '/work', '/work/mirror'], count: 140 },
  { items: ['/', '/work', '/contact'], count: 38 },
  { items: ['/', '/about'], count: 96 },
  { items: ['/work', '/work/float'], count: 51 },
]

export default function ChartJourney() {
  return <div className="w-full"><JourneyExplorer journeys={JOURNEYS} /></div>
}
