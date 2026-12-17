import { useState } from 'react'
import { Stroke } from '@kolkrabbi/kol-component'

const PROFILES = { uniform: Array(11).fill(1), taper: Array.from({ length: 11 }, (_, i) => 1 - i / 10), lens: Array.from({ length: 11 }, (_, i) => 1 - Math.abs((2 * i) / 10 - 1)) }

export default function StrokeBasic() {
  const [value, setValue] = useState({
    color: '#121215', opacity: 100, align: 'center', weight: 1, ends: ['none', 'line-arrow'],
    style: 'Solid', join: 'miter', miter: 28.96, profile: { key: 'uniform', samples: PROFILES.uniform },
  })
  const onChange = (part) => setValue((v) => ({
    ...v, ...part,
    ...(part.profile && { profile: { key: part.profile, samples: PROFILES[part.profile] } }),
    ...(part.flip && { profile: { ...v.profile, samples: [...v.profile.samples].reverse() } }),
  }))
  return (
    <div className="w-60" data-rail>
      <Stroke value={value} onChange={onChange} />
    </div>
  )
}
