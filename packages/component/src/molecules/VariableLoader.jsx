import { useEffect, useId, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import ControlsCard from './ControlsCard.jsx'
import ControlGroup from './ControlGroup.jsx'
import ControlSlider from './ControlSlider.jsx'
import LabeledControl from './LabeledControl.jsx'

const WEIGHT = [{ tag: 'wght', label: 'Weight', min: 100, max: 900, value: 400 }]

/**
 * VariableLoader — Loads a variable font, from an address or a file dropped on it, and sets its axes with sliders.
 *
 * The font is loaded once and named for this card alone, so it never touches the page's own fonts.
 *
 * @param {string}  [src]              the font's address; unset, it waits for a file
 * @param {string}  [name]             the name shown over the sample; unset, the file's
 * @param {Array}   [axes]             `[{ tag, label, min, max, value }]`, one slider each; unset, the weight
 * @param {string}  [text]             the sample, which you can write over
 * @param {string}  [emptyText='Drop a font here']  the words while there is no font
 * @param {string}  [className]        on the card
 */
export default function VariableLoader({ src, name, axes = WEIGHT, text = 'Quiet harbours keep the old boats.', emptyText = 'Drop a font here', className = '' }) {
  const id = useId().replace(/:/g, '')
  const input = useRef(null)
  const [font, setFont] = useState(null)
  const [state, setState] = useState(src ? 'loading' : 'empty')
  const [over, setOver] = useState(false)
  const [values, setValues] = useState(() => Object.fromEntries(axes.map((a) => [a.tag, a.value ?? a.min])))

  const load = (source, label) => {
    const family = `kol-loader-${id}-${Date.now()}`
    setState('loading')
    new FontFace(family, source).load()
      .then((face) => { document.fonts.add(face); setFont({ family, label }); setState('ready') })
      .catch(() => setState('failed'))
  }

  useEffect(() => { if (src) load(`url(${JSON.stringify(src)})`, name ?? src.split('/').pop()) }, [src])

  const fromFile = (file) => file && file.arrayBuffer().then((buffer) => load(buffer, name ?? file.name))
  const drop = (e) => { e.preventDefault(); setOver(false); fromFile(e.dataTransfer.files?.[0]) }
  const settings = axes.map((a) => `"${a.tag}" ${values[a.tag]}`).join(', ')
  const words = { empty: emptyText, loading: 'Loading', failed: 'This font could not be loaded' }[state]

  const stage = (
    <div onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={drop}
      className={`flex min-h-48 w-full flex-col justify-center gap-3 p-6 transition-colors duration-150 motion-reduce:transition-none ${over ? 'bg-ui-field' : ''}`}>
      {state === 'ready'
        ? <>
            <span className="kol-field-description">{font.label}</span>
            <p contentEditable suppressContentEditableWarning className="m-0 text-auto outline-none" style={{ fontFamily: `"${font.family}"`, fontVariationSettings: settings, fontSize: 56, lineHeight: 1.1 }}>{text}</p>
          </>
        : <span className="kol-field-description text-center">{words}</span>}
    </div>
  )

  return (
    <ControlsCard stacked className={`w-full ${className}`.trim()} preview={stage}>
      <Button size="md" iconLeft="upload" onClick={() => input.current?.click()}>Load a font</Button>
      <input ref={input} type="file" accept=".ttf,.otf,.woff,.woff2" className="hidden" onChange={(e) => fromFile(e.target.files?.[0])} />
      {axes.map((a) => (
        <LabeledControl key={a.tag} horizontal labelWidth="fit-content" label={a.label ?? a.tag} className="w-56"><ControlGroup aria-label={a.label ?? a.tag} min={a.min} max={a.max} value={values[a.tag]} disabled={state !== 'ready'} onChange={(v) => setValues((all) => ({ ...all, [a.tag]: v }))} chars={4}><ControlSlider /></ControlGroup></LabeledControl>
      ))}
    </ControlsCard>
  )
}
