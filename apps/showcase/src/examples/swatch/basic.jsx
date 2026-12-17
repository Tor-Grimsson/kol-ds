import { useState } from 'react'
import { Swatch } from '@kolkrabbi/kol-component'

const COLORS = ['#121215', '#AD5038', '#D65D0E', '#F2C14E', '#49A0A2', '#1F3A5F', '#F4F1EA']

export default function SwatchBasic() {
  const [picked, setPicked] = useState('#D65D0E')
  return (
    <div className="flex items-center gap-2">
      {COLORS.map((hex) => <Swatch key={hex} size={32} hex={hex} title={hex} selected={hex === picked} onClick={() => setPicked(hex)} />)}
      <Swatch size={32} showTransparent title="None" selected={picked == null} onClick={() => setPicked(null)} aria-label="None" />
    </div>
  )
}
