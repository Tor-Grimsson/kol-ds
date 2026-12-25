import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Badge from '../atoms/Badge.jsx'
import ControlsCard from './ControlsCard.jsx'
import ControlGroup from './ControlGroup.jsx'
import ControlSlider from './ControlSlider.jsx'
import LabeledControl from './LabeledControl.jsx'
import useAxisAnimation from '../hooks/useAxisAnimation.js'

const FACES = [{ value: 'normal', label: 'Roman' }, { value: 'italic', label: 'Italic' }]

/**
 * VariablePlayer — A variable font word that moves. A word in a variable font whose weight moves on its own until you take the slider.
 *
 * It plays from `min` to `max` and back. Grabbing the slider stops it; the play button starts it again. With reduced
 * motion it starts still.
 *
 * @param {string}   fontFamily       the variable font
 * @param {string}   [text='Variable'] the word shown
 * @param {number}   [min=300]        the lightest weight it reaches
 * @param {number}   [max=900]        the heaviest weight it reaches
 * @param {boolean}  [italic=false]   the font has an italic: a menu picks Roman or Italic
 * @param {string}   [className]      on the card
 */
export default function VariablePlayer({ fontFamily, text = 'Variable', min = 300, max = 900, italic = false, className = '' }) {
  const [running, setRunning] = useState(true)
  const [face, setFace] = useState('normal')
  const { value, setValue, reduced } = useAxisAnimation({ min, max, running, initial: 400 })
  const weight = Math.round(value)
  const playing = running && !reduced
  const take = (next) => { setRunning(false); setValue(next) }

  const stage = (
    <div className="relative flex min-h-64 w-full items-center justify-center p-6">
      <Badge className="absolute right-4 top-4 tabular-nums">wght {weight}</Badge>
      <p className="m-0 text-center leading-none text-auto" style={{ fontFamily, fontWeight: weight, fontStyle: face, fontSize: 'clamp(64px, 12vw, 144px)' }}>{text}</p>
    </div>
  )

  return (
    <ControlsCard stacked className={`w-full ${className}`.trim()} options={italic ? FACES : undefined} value={face} onChange={setFace} preview={stage}>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Button size="md" iconOnly={playing ? 'pause' : 'play'} aria-label={playing ? 'Pause' : 'Play'} disabled={reduced} onClick={() => setRunning(!running)} />
        <LabeledControl horizontal labelWidth="fit-content" label="Weight" className="min-w-0 flex-1"><ControlGroup aria-label="Weight" min={min} max={max} value={weight} onChange={take} chars={4}><ControlSlider /></ControlGroup></LabeledControl>
      </div>
    </ControlsCard>
  )
}
