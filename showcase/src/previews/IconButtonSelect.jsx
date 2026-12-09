import { useState } from 'react'
import { IconButtonSelect } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

const ITEMS = [{ value: 'play', icon: 'play-solid', label: 'Play' }, { value: 'refresh', icon: 'refresh', label: 'Loop' }, { value: 'grid', icon: 'grid', label: 'Grid' }, { value: 'x', icon: 'x', label: 'Off' }]

/* Four keys in two columns, one lit: pick another to move the light. */
export default function IconButtonSelectPreview() {
  const [v, setV] = useState('play')
  return <IconButtonSelect value={v} onChange={setV} items={ITEMS} columns={2} />
}
