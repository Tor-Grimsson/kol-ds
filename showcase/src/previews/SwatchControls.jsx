import { useState } from 'react'
import { SwatchControls, SwatchStack, EyedropPick } from '@kolkrabbi/kol-component'

export const stage = 'md'
export const variants = ['default', 'compact', 'square']

async function eyedrop(setSample) {
  if (!('EyeDropper' in window)) return
  try {
    const { sRGBHex } = await new window.EyeDropper().open()
    setSample(sRGBHex)
  } catch {
  }
}

export default function SwatchControlsPreview({ variant = 'default' }) {
  const [fill, setFill] = useState('#F59E0B')
  const [stroke, setStroke] = useState('#0EA5E9')
  const [active, setActive] = useState('fill')
  const [sample, setSample] = useState('#22C55E')

  const swap = () => {
    setFill(stroke)
    setStroke(fill)
  }

  const clear = () => {
    active === 'fill' ? setFill('transparent') : setStroke('transparent')
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-6">
        <SwatchControls
          fillColor={fill}
          strokeColor={stroke}
          activePaint={active}
          onSwap={swap}
          onClear={clear}
          sampleColor={sample}
          onPick={() => eyedrop(setSample)}
        />
        <button
          type="button"
          onClick={() => setActive((p) => (p === 'fill' ? 'stroke' : 'fill'))}
          className="kol-mono-12 text-fg-48 underline underline-offset-2"
        >
          {`active: ${active} — flip`}
        </button>
      </div>

      <div className="flex flex-wrap items-start gap-10">
        <div className="flex flex-col gap-2">
          <p className="kol-mono-12 text-fg-48">SwatchStack</p>
          <SwatchStack
            variant={variant}
            fillColor={fill}
            strokeColor={stroke}
            activePaint={active}
            onSwap={swap}
            onClear={clear}
            {...(variant === 'square' ? { fillLabel: 'Fill', strokeLabel: 'Stroke', swapLabel: 'Swap fill and stroke', clearLabel: 'None' } : {})}
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="kol-mono-12 text-fg-48">SwatchStack onPick</p>
          <SwatchStack
            variant={variant}
            fillColor={fill}
            strokeColor={stroke}
            activePaint={active}
            onPick={setActive}
            onSwap={swap}
            onClear={clear}
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="kol-mono-12 text-fg-48">EyedropPick</p>
          <EyedropPick sampleColor={sample} onPick={() => eyedrop(setSample)} />
        </div>
        <div className="flex flex-col gap-2">
          <p className="kol-mono-12 text-fg-48">EyedropPick · disabled</p>
          <EyedropPick sampleColor={sample} onPick={() => {}} disabled />
        </div>
      </div>
    </div>
  )
}
