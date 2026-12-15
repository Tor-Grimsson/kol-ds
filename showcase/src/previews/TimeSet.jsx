import { TimeSet } from '@kolkrabbi/kol-component'
import { VOYAGER_MILESTONES } from 'layouts-fixture/timeline'

export const stage = 'full'

export default function TimeSetPreview() {
  return <div className="w-full p-6"><TimeSet milestones={VOYAGER_MILESTONES} /></div>
}
