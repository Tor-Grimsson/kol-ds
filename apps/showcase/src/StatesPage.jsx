import { useLayoutEffect, useRef, useState } from 'react'
import { Button, Toggle, ToggleGroup } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'

const STEPS = [
  { name: 'Rest', token: '--kol-state-rest', when: 'Nothing is on it.' },
  { name: 'Hover', token: '--kol-state-hover', when: 'The pointer is on it.' },
  { name: 'Down', token: '--kol-state-down', when: 'It is being pressed.' },
  { name: 'On', token: '--kol-state-on', when: 'A toggle that is on, hovered or not.' },
]

/** A step's fill, with the token it reads and the value the theme gives it here. */
function Step({ name, token, when }) {
  const box = useRef(null)
  const [value, setValue] = useState('')
  useLayoutEffect(() => {
    const read = () => setValue(getComputedStyle(box.current).backgroundColor)
    read()
    const watch = new MutationObserver(read)
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-theme-variant', 'class'] })
    return () => watch.disconnect()
  }, [token])
  return (
    <div className="flex flex-col gap-2">
      <div ref={box} className="h-16 rounded-[var(--kol-radius-8)]" style={{ background: `var(${token})` }} />
      <p className="kol-ui-body text-emphasis">{name}</p>
      <p className="kol-ui-body text-meta">{when}</p>
      <code className="kol-doc-code-inline w-fit">{token}</code>
      <code className="kol-doc-code-inline w-fit">{value}</code>
    </div>
  )
}

/** How long a live button takes to change, read from its own style. */
function Movement() {
  const ref = useRef(null)
  const [time, setTime] = useState('')
  useLayoutEffect(() => {
    const b = ref.current?.querySelector('button')
    if (b) setTime(getComputedStyle(b).transitionProperty === 'none' ? 'no time: it has no transition' : getComputedStyle(b).transitionDuration)
  }, [])
  return (
    <div ref={ref} className="flex flex-col gap-4">
      <p className="kol-doc-body">Hover, down and on change at once, in and out, so no two parts are lit together on the way from one to the next. The button below reads <code className="kol-doc-code-inline">{time}</code>.</p>
      <div><Button size="md">Move across me</Button></div>
    </div>
  )
}

/** The one ladder every button and toggle reads (plan 2.42). The values are the theme's; this page reads them. */
export default function StatesPage() {
  const [view, setView] = useState('grid')
  const [bold, setBold] = useState(false)
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10">
      <DocHeader title="States" lede="One set of fills for every button and toggle, written once in the theme." />
      <DocSection id="steps" title="The steps">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{STEPS.map((s) => <Step key={s.token} {...s} />)}</div>
      </DocSection>
      <DocSection id="try" title="Try them">
        <div className="flex flex-wrap items-center gap-4 rounded-[var(--kol-radius-12)] border border-fg-08 p-8">
          <Button size="md">Button</Button>
          <Toggle size="md" variant="primary" icon="bookmark" label="Bookmark" pressed={bold} onChange={setBold} />
          <ToggleGroup size="md" value={view} onChange={setView} options={[{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }, { value: 'board', label: 'Board' }]} ariaLabel="View" />
          <Button size="md" disabled>Disabled</Button>
        </div>
        <p className="kol-doc-body">Press Tab to see the ring. It is drawn on the keyboard only, never after a click. A disabled part is drawn at <code className="kol-doc-code-inline">--kol-opacity-disabled</code> and takes no hover.</p>
      </DocSection>
      <DocSection id="movement" title="Movement"><Movement /></DocSection>
    </div>
  )
}
