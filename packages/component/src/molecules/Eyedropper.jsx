import { useEffect, useState } from 'react'
import Button from '../atoms/Button.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import Swatch from './Swatch.jsx'

/**
 * Eyedropper — An eyedropper and the colour it last picked.
 *
 * The button shows only where the browser can pick from the screen.
 *
 * @param {string}   [sampleColor]      the picked colour
 * @param {Function} [onPick]           `() => void`, the eyedropper pressed; the host opens the browser's eyedropper
 * @param {boolean}  [disabled=false]   the button cannot be pressed
 */
export default function Eyedropper({ sampleColor, onPick, disabled = false }) {
  const supported = useEyeDropperSupported()

  return (
    <div className="flex items-center gap-1 shrink-0">
      {supported && (
        <Tooltip label="Pick a color from the canvas" asChild>
        <Button size="md" iconOnly="eyedrop" aria-label="Eyedropper" onClick={onPick} disabled={disabled} />
        </Tooltip>
      )}
      <Swatch hex={sampleColor} size={16} radius="full" variant="halo" title="Sampled color" />
    </div>
  )
}

function useEyeDropperSupported() {
  const [supported, setSupported] = useState(false)
  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'EyeDropper' in window)
  }, [])
  return supported
}
