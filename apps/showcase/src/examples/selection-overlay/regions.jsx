import { useEffect, useState } from 'react'
import { OverlayRegions } from '@kolkrabbi/kol-component'

export const title = 'Areas that answer a press'
export const text = 'Where two shapes cross they make three areas. Press one to pick it, or drag across more.'
export const height = 320

const REGIONS = [
  { d: 'M60 40H240V100H160V200H60Z' },
  { d: 'M160 100H240V200H160Z' },
  { d: 'M240 100H340V220H160V200H240Z' },
]

export default function Example() {
  const [over, setOver] = useState(null)
  const [picked, setPicked] = useState([])
  const [drag, setDrag] = useState(false)
  useEffect(() => {
    const up = () => setDrag(false)
    window.addEventListener('mouseup', up)
    return () => window.removeEventListener('mouseup', up)
  }, [])
  return (
    <div className="relative shrink-0 overflow-hidden rounded-(--kol-radius-8) bg-ui-field" style={{ width: 400, height: 260 }}>
      <OverlayRegions regions={REGIONS} over={over} picked={picked}
        onPress={(i) => { setPicked([i]); setDrag(true) }}
        onEnter={(i) => { setOver(i); if (drag) setPicked((all) => (all.includes(i) ? all : [...all, i])) }}
        onLeave={() => setOver(null)} />
    </div>
  )
}
