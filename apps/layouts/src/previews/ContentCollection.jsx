import { useState } from 'react'
import { ContentCollection, Item, TabsRow } from '@kolkrabbi/kol-component'

export const frame = 800

export const variants = ['fluid', 'cols']
export const stage = 'lg'

const ITEMS = [
  { title: 'Kolkrabbi Identity', date: '15 Aug 2026', size: '2.4 MB' },
  { title: 'poster-spread.png', date: '19 Jun 2026', size: '1.2 MB' },
  { title: 'reel-cut-04.mp4', date: '21 Jun 2026', size: '48 MB' },
  { title: 'wordmark-final.svg', date: '02 Jul 2026', size: '18 KB' },
  { title: 'type-specimen.pdf', date: '11 Jul 2026', size: '3.1 MB' },
  { title: 'mood-05.jpg', date: '28 Jul 2026', size: '860 KB' },
]

export default function ContentCollectionPreview({ variant = 'fluid' }) {
  const [form, setForm] = useState('grid')
  const cols = variant === 'cols' ? { md: 3, xl: 4 } : undefined
  return (
    <div className={`flex w-full flex-col gap-4 ${cols ? '' : 'max-w-[40rem]'}`}>
      <TabsRow variant="track" choice fill={false}
        tabs={[{ value: 'grid', label: 'GRID' }, { value: 'list', label: 'LIST' }]}
        value={form}
        onChange={setForm}
      />
      <ContentCollection form={form} cols={cols}>
        {ITEMS.map((item) => (
          <Item key={item.title} filled={form === 'grid'} title={item.title} description={`${item.date}, ${item.size}`} />
        ))}
      </ContentCollection>
    </div>
  )
}
