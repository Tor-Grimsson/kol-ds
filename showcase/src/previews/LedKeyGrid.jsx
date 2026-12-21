import { useState } from 'react'
import { LedKeyGrid } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

const ITEMS = [{ value: 'play', icon: 'play-solid', label: 'Play' }, { value: 'refresh', icon: 'refresh', label: 'Loop' }, { value: 'grid', icon: 'grid', label: 'Grid' }, { value: 'x', icon: 'x', label: 'Off' }]

export default function LedKeyGridPreview() {
  const [v, setV] = useState('play')
  return <LedKeyGrid value={v} onChange={setV} items={ITEMS} columns={2} />
}
