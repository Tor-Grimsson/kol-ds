import { useEffect, useState } from 'react'
import { AppHub } from '@kolkrabbi/kol-shell'
import { GrowthLineStage } from '@kolkrabbi/kol-component'
import logomark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?url'

const HEX_D = 'M50 0L93.3 25V75L50 100L6.7 75V25Z'
const HEX_24 = 'M12 1 L21.526 6.5 L21.526 17.5 L12 23 L2.474 17.5 L2.474 6.5 Z'
const HEX_SOLID = (w, h) => {
  const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h)
  const g = c.getContext('2d'), s = 0.4 * Math.min(w, h)
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height)
  g.translate((w - s) / 2, (h - s) / 2); g.scale(s / 24, s / 24)
  g.fillStyle = '#000'; g.fill(new Path2D(HEX_24))
  return c
}
const PAGES = {
  '/orb': { shape: 'orb' },
  '/path': { shape: HEX_D, params: { minGap: 8, maxGap: 32, contrast: 1.4, growth: 8 } },
  '/outline': { shape: HEX_SOLID, seed: 'outline', params: { minGap: 5, maxGap: 18, contrast: 1.2, growth: 10 } },
}

const BASE = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/growth`
const parse = () => { const p = decodeURIComponent(location.pathname.slice(BASE.length)); return PAGES[p] ? p : '/orb' }

const APP = {
  name: 'Growth',
  subtitle: 'The growing line',
  logomark,
  defaultTheme: 'dark',
  about: 'One closed line that grows into a shape and never crosses itself, on @kolkrabbi/kol-growth. Move the pointer to push it, press to blast it.',
  links: [{ label: 'Design system', url: 'https://ui.kolkrabbi.io' }],
}

export default function App() {
  const [path, setPath] = useState(parse)
  useEffect(() => {
    const on = () => setPath(parse())
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])
  return (
    <AppHub
      app={APP}
      items={[{ icon: 'circle', path: '/orb', label: 'Orb' }, { icon: 'polygon', path: '/path', label: 'Path' }, { icon: 'polygon', path: '/outline', label: 'Outline' }]}
      currentPath={path}
      onNavigate={(p) => { history.pushState(null, '', `${BASE}${encodeURI(p)}`); setPath(parse()) }}
      homePath="/orb"
      dev={{ tabs: [] }}
    >
      <div className="h-dvh min-h-0">
        <GrowthLineStage key={path} {...PAGES[path]} className="text-fg-48" />
      </div>
    </AppHub>
  )
}
