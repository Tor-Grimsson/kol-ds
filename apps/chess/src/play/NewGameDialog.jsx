import { useEffect, useState } from 'react'
import { Button, ButtonGroup, Dropdown, FullscreenOverlay, LabeledControl } from '@kolkrabbi/kol-component'
import { OPPONENTS, findOpponent } from './opponents.js'
import { PRESETS, UNLIMITED } from './timeControls.js'

const CLASS_ORDER = [
  ['bullet', 'Bullet'],
  ['blitz', 'Blitz'],
  ['rapid', 'Rapid'],
  ['classical', 'Classical']
]

const TIME_OPTIONS = [
  { value: UNLIMITED.id, label: 'Unlimited' },
  ...CLASS_ORDER.flatMap(([klass, label]) =>
    PRESETS.filter((c) => c.klass === klass).map((c) => ({
      value: c.id,
      label: (
        <span className="flex w-full items-baseline justify-between gap-3">
          <span>{c.id}</span>
          <span className="kol-helper-12 text-fg-48">{label}</span>
        </span>
      )
    }))
  )
]

const COLOURS = [
  { value: 'white', label: 'White' },
  { value: 'black', label: 'Black' },
  { value: 'random', label: 'Random' }
]

const NewGameDialog = ({ open, initial, onStart, onClose }) => {
  const [draft, setDraft] = useState(initial)

  useEffect(() => {
    if (open) setDraft(initial)
  }, [open, initial])

  const opponent = findOpponent(draft.opponentKey)

  const start = () => {
    const colour = draft.colour === 'random' ? (Math.random() < 0.5 ? 'white' : 'black') : draft.colour
    onStart({ ...draft, colour })
  }

  return (
    <FullscreenOverlay open={open} onClose={onClose}>
      <div className="flex w-[min(460px,calc(100vw-48px))] flex-col">
        <span className="kol-helper-12 text-fg-64">NEW GAME</span>
        <div className="mt-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <LabeledControl label="OPPONENT" labelClass="kol-helper-12 text-fg-64">
              <Dropdown
                className="w-full"
                size="lg"
                value={draft.opponentKey}
                options={OPPONENTS.map((o) => ({ value: o.key, label: o.label }))}
                onChange={(v) => setDraft((d) => ({ ...d, opponentKey: v }))}
              />
            </LabeledControl>
            <p className="kol-mono-12 text-fg-48">{opponent.note}</p>
          </div>

          <LabeledControl label="YOU PLAY" labelClass="kol-helper-12 text-fg-64">
            <Dropdown
              className="w-full"
              size="lg"
              value={draft.colour}
              options={COLOURS}
              onChange={(v) => setDraft((d) => ({ ...d, colour: v }))}
            />
          </LabeledControl>

          <LabeledControl label="TIME CONTROL" labelClass="kol-helper-12 text-fg-64">
            <ButtonGroup
              layout="joined"
              vertical
              size="lg"
              className="w-full"
              ariaLabel="Time control"
              value={draft.controlId}
              options={TIME_OPTIONS}
              onChange={(v) => setDraft((d) => ({ ...d, controlId: v }))}
            />
          </LabeledControl>
        </div>

        <div className="mt-8 flex flex-col gap-2">
          <Button variant="accent" size="lg" className="w-full" onClick={start}>
            Start game
          </Button>
          <Button tone="primary" size="md" className="w-full" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </FullscreenOverlay>
  )
}

export default NewGameDialog
