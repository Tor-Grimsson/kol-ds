import { useState } from 'react'
import { Slider } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['minimal', 'vertical', 'scrub', 'dual', 'panel']

export default function SliderPreview({ variant = 'minimal' }) {
  const [v, setV] = useState(40)
  const [inV, setInV] = useState(20)
  const [outV, setOutV] = useState(80)
  if (variant === 'vertical') return (
    <div className="flex items-end gap-8">
      <Slider direction="vertical" readout="none" min={0} max={100} value={v} onChange={setV} aria-label="Volume" />
    </div>
  )
  if (variant === 'scrub') return <div className="flex w-full flex-col gap-4"><Slider variant="scrub" readout="none" min={0} max={100} value={v} onChange={setV} aria-label="Scrub" /></div>
  if (variant === 'dual') return (
    <div className="flex w-full flex-col gap-4">
      <Slider
        label="Trim"
        variant="dual"
        min={0}
        max={100}
        value={inV}
        onChange={setInV}
        value2={outV}
        onChange2={setOutV}
      />
    </div>
  )
  if (variant === 'panel') return (
    <div className="flex w-80 items-center gap-4">
      <Slider variant="panel" value={v} onChange={setV} label="mix" />
    </div>
  )
  return <div className="flex w-full flex-col gap-4"><Slider min={0} max={100} value={v} onChange={setV} /></div>
}

export function examples({ variant = 'minimal' }) {
  const [v, setV] = useState(40)
  const [inV, setInV] = useState(20)
  const [outV, setOutV] = useState(80)
  const [head, setHead] = useState(50)
  const [lvl, setLvl] = useState(40)
  return (
    <div className="flex w-full flex-col gap-4">
      {variant === 'minimal' && (<>
      <Slider label="Opacity" min={0} max={100} value={v} onChange={setV} />

      <Slider
        label="Gain"
        min={0}
        max={100}
        value={v}
        onChange={setV}
        readout="value"
        defaultValue={50}
        formatValue={(n) => `${Math.round(n)}%`}
      />
      <Slider label="Send" min={0} max={100} value={v} onChange={setV} readout="none" />
      </>)}
      {variant === 'vertical' && (
        <div className="flex items-end gap-8">
          <Slider direction="vertical" label="Vol" readout="value" min={0} max={100} value={v} onChange={setV} height={128} />
        </div>
      )}
      {variant === 'dual' && (<>

      <Slider
        label="Loop"
        variant="dual"
        min={0}
        max={100}
        value={inV}
        onChange={setInV}
        value2={outV}
        onChange2={setOutV}
        label1={`in ${Math.round(inV)}`}
        label2={`out ${Math.round(outV)}`}
        playhead={head}
        onPlayheadChange={setHead}
      />
      </>)}
      {variant === 'panel' && (
        <div className="flex w-80 items-center gap-4">
          <Slider variant="panel" value={lvl} onChange={setLvl} label="lvl" direction="vertical" height={72} />
        </div>
      )}
    </div>
  )
}
