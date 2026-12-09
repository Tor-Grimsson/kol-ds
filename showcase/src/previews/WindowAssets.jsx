import { useState } from 'react'
import { Button, WindowAssets } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* The editor's Assets window (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.7): the logos and the media client are the
   host's; here two of the KOL identity's marks and six plain images */
const MARK = (file) => <img src={`/identity/kol-ds/${file}`} alt="" className="block h-full w-full object-contain" />
const LOGOS = [{ name: 'logomark', logo: MARK('kol-ds-logomark.svg') }, { name: 'favicon', logo: MARK('kol-ds-favicon.svg') }]
const IMG = (hue) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="hsl(${hue} 30% 55%)"/></svg>`)
const loadImages = () => Promise.resolve([20, 80, 140, 200, 260, 320].map((h) => ({ key: `render-${h}.jpg`, src: IMG(h), name: `render-${h}.jpg` })))

export default function WindowAssetsPreview() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="sm" pressed={open} onClick={() => setOpen(!open)}>Assets</Button>
      {open && <WindowAssets logos={LOGOS} loadImages={loadImages} onClose={() => setOpen(false)} />}
    </>
  )
}
