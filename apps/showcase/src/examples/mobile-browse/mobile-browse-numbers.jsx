import { useState } from 'react'
import { Button, MenuDropdown } from '@kolkrabbi/kol-component'
import { MobileBrowse, PhoneCard, PhoneFigures, PhoneTable } from '@kolkrabbi/kol-shell'

export const title = 'Browse, a site\'s numbers'
export const text = 'The same first row and search, then a row of the app\'s own buttons over its cards.'
export const fill = true
export const height = 844

const PAGES = [{ id: '/', name: '/', visits: 1204 }, { id: '/work', name: '/work', visits: 640 }, { id: '/about', name: '/about', visits: 312 }, { id: '/contact', name: '/contact', visits: 98 }]
const DAYS = ['Last 7 days', 'Last 30 days', 'Last 90 days'].map((d) => ({ value: d, label: d }))

export default function Example() {
  const [site, setSite] = useState('studio')
  const [query, setQuery] = useState('')
  const [days, setDays] = useState(DAYS[0].value)
  return (
    <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden bg-surface-primary [contain:paint]" data-mobile-frame>
      <MobileBrowse title="Metric" pick={{ name: 'Sites', value: site, onChange: setSite, options: [{ value: 'studio', label: 'studio' }, { value: 'journal', label: 'journal' }] }} onSettings={() => {}}
        search={{ value: query, onChange: (e) => setQuery(e.target.value), placeholder: 'Search pages' }}
        row={<><MenuDropdown value={days} options={DAYS} onChange={setDays} aria-label="Dates" /><span className="flex-1" /><Button variant="primary" iconOnly="filter" aria-label="Filter" /><Button variant="primary" iconOnly="refresh" aria-label="Refresh" /></>}>
        <div className="flex flex-col gap-4">
          <PhoneFigures items={[{ label: 'Visitors', value: '2,254' }, { label: 'Views', value: '4,810' }]} />
          <PhoneCard title="Pages" flush>
            <PhoneTable dense rows={PAGES.filter((p) => p.name.includes(query))} rowKey={(p) => p.id} columns={[{ key: 'name', header: 'Page', render: (p) => p.name }, { key: 'visits', header: 'Visits', width: 72, align: 'right', render: (p) => p.visits }]} />
          </PhoneCard>
        </div>
      </MobileBrowse>
    </div>
  )
}
