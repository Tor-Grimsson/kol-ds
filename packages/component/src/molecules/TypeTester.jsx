import { useEffect, useRef, useState } from 'react'
import ControlsCard from './ControlsCard.jsx'
import ControlGroup from './ControlGroup.jsx'
import ControlSlider from './ControlSlider.jsx'
import LabeledControl from './LabeledControl.jsx'

/**
 * TypeTester — A line of type to write in, with its style, size, leading and spacing over it.
 *
 * Under the md width only the size shows. Your text stays when the part draws again.
 *
 * @param {string} fontFamily  the font under test
 * @param {'normal'|'italic'} [fontStyle='normal']  its style
 * @param {string} [text]  the sample you can write over
 * @param {Array} [styles]  the menu, `[{ label, value }]`, the value a font weight
 * @param {string|number} [initialStyle='Regular']  the style it starts at, by label or value
 * @param {number} [initialSize=64]  the size it starts at, in px
 * @param {number} [initialLeading=10]  the leading it starts at, 0 to 50 for 90 to 140 percent
 * @param {number} [lineClamp]  the most lines shown, then an ellipsis
 * @param {string} [className]  on the card
 */
export default function TypeTester({
  fontFamily,
  fontStyle = 'normal',
  text = '',
  styles = [],
  initialStyle = 'Regular',
  initialSize = 64,
  initialLeading = 10,
  lineClamp = null,
  className = '',
}) {
  const seed = styles.find((s) => s.label === initialStyle || s.value === initialStyle)?.value ?? initialStyle
  const [size, setSize] = useState(initialSize)
  const [leading, setLeading] = useState(initialLeading)
  const [spacing, setSpacing] = useState(0)
  const [weight, setWeight] = useState(seed)
  const editableRef = useRef(null)

  useEffect(() => setWeight(seed), [seed])
  useEffect(() => {
    if (editableRef.current && editableRef.current.textContent !== text) {
      editableRef.current.textContent = text
    }
  }, [text])

  const sample = (
    <div className={`flex w-full self-stretch p-4 md:p-6 ${lineClamp ? 'items-start' : ''}`.trim()}><div
      ref={editableRef}
      contentEditable
      suppressContentEditableWarning
      className="w-full min-w-0 bg-transparent text-auto outline-none"
      style={{
        fontFamily,
        fontStyle,
        fontWeight: weight,
        fontSize: `${size}px`,
        lineHeight: `${90 + leading}%`,
        letterSpacing: `${spacing}px`,
        overflowWrap: 'break-word',
        hyphens: 'none',
        ...(lineClamp && {
          display: '-webkit-box',
          WebkitLineClamp: lineClamp,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }),
      }}
    /></div>
  )

  return (
    <ControlsCard stacked className={`w-full ${className}`.trim()} options={styles.length ? styles : undefined} value={weight} onChange={setWeight} preview={sample}>
      <LabeledControl horizontal labelWidth="fit-content" label="Size" className="w-56"><ControlGroup aria-label="Size" min={12} max={200} value={size} onChange={setSize} chars={4}><ControlSlider /></ControlGroup></LabeledControl>
      <LabeledControl horizontal labelWidth="fit-content" label="Leading" className="hidden w-56 md:flex"><ControlGroup aria-label="Leading" min={0} max={50} value={leading} onChange={setLeading} chars={4} formatValue={(val) => 90 + val}><ControlSlider /></ControlGroup></LabeledControl>
      <LabeledControl horizontal labelWidth="fit-content" label="Spacing" className="hidden w-56 md:flex"><ControlGroup aria-label="Spacing" min={-50} max={50} value={spacing} onChange={setSpacing} chars={4}><ControlSlider /></ControlGroup></LabeledControl>
    </ControlsCard>
  )
}
