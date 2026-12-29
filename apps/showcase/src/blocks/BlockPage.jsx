import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button, CodeBlock, ToggleGroup } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { Link } from 'react-router-dom'
import PreviewBar, { codeAt, pickedOf } from '../PreviewBar.jsx'
import useFullWidth from '../useFullWidth.js'
import { blockOf, codeOf, viewHref } from './blocks.js'

const WIDTHS = [
  { value: 'desktop', icon: 'desktop', ariaLabel: 'Desktop', width: '100%' },
  { value: 'tablet', icon: 'tablet', ariaLabel: 'Tablet, 768', width: 768 },
  { value: 'phone', icon: 'mobile', ariaLabel: 'Phone, 390', width: 390 },
]

/** Hands the page's light or dark to the preview, now and whenever it changes. */
function useThemeInto(frame) {
  useEffect(() => {
    const copy = () => {
      const root = frame.current?.contentDocument?.documentElement
      if (!root) return
      const theme = document.documentElement.dataset.theme
      if (theme) root.dataset.theme = theme
      else delete root.dataset.theme
    }
    copy()
    const el = frame.current
    el?.addEventListener('load', copy)
    const watch = new MutationObserver(copy)
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => { watch.disconnect(); el?.removeEventListener('load', copy) }
  }, [frame])
}

/** The block live in a frame of its own, so its layout answers to the width the switch gives it. The bar over it holds what
 *  the block can be switched between, the link that opens it alone, and the widths. */
function Preview({ src, title, choices, picked, onPick }) {
  const frame = useRef(null)
  const [width, setWidth] = useState('desktop')
  useThemeInto(frame)
  const w = WIDTHS.find((x) => x.value === width).width
  return (
    <div className="flex flex-col gap-3">
      <PreviewBar choices={choices} picked={picked} onPick={onPick}>
        <Button variant="ghost" iconRight="external-link" href={src} target="_blank" rel="noreferrer">Open alone</Button>
        <ToggleGroup size="md" value={width} onChange={setWidth} options={WIDTHS.map(({ value, icon, ariaLabel }) => ({ value, icon, ariaLabel }))} ariaLabel="Preview width" />
      </PreviewBar>
      <div className="flex justify-center overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 bg-[var(--kol-ui-canvas)]">
        <iframe ref={frame} title={`${title} preview`} src={src} data-width={width} className="block h-[640px] max-w-full border-0 bg-[var(--kol-surface-primary)]" style={{ width: w }} />
      </div>
    </div>
  )
}

const FRAMES = [
  { label: 'Mobile', width: 390, height: 844, shown: 390 },
  { label: 'Tablet, upright', width: 820, height: 1180, shown: 586 },
]

/** One screen at its own size, drawn smaller to fit the place it has. */
function Screen({ src, title, label, width, height, shown }) {
  const box = useRef(null)
  const frame = useRef(null)
  const [scale, setScale] = useState(shown / width)
  useThemeInto(frame)
  useLayoutEffect(() => {
    const watch = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width))
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [width])
  return (
    <figure className="flex max-w-full flex-col gap-3" style={{ width: shown }}>
      <div className="overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08">
        <div ref={box} className="relative overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
          <iframe ref={frame} title={`${title}, ${label}`} src={src} className="absolute top-0 left-0 block max-w-none origin-top-left border-0 bg-[var(--kol-surface-primary)]" style={{ width, height, scale }} />
        </div>
      </div>
      <figcaption className="kol-ui-body text-meta">{label}, {width} by {height}</figcaption>
    </figure>
  )
}

/** The block in a mobile frame and an upright tablet frame, both on the screen picked in the bar. */
function Screens({ src, title, choices, picked, onPick }) {
  return (
    <div className="flex flex-col gap-3">
      <PreviewBar choices={choices} picked={picked} onPick={onPick}>
        <Button variant="ghost" iconRight="external-link" href={src} target="_blank" rel="noreferrer">Open alone</Button>
      </PreviewBar>
      <div className="flex flex-wrap items-start gap-8">
        {FRAMES.map((f) => <Screen key={f.label} src={src} title={title} {...f} />)}
      </div>
    </div>
  )
}

/** A block's or a product's page: its name and sentence, the live preview under its bar, the install line and the code. */
export default function BlockPage({ name }) {
  const block = blockOf(name)
  const [picks, setPicks] = useState({})
  useFullWidth()
  if (!block) return <div className="mx-auto w-full max-w-[640px]"><DocHeader title={name} /></div>
  const { slug, text, component, frames, choices } = block
  const Live = frames ? Screens : Preview
  const picked = pickedOf(choices, picks)
  const value = picked[choices[0]?.name]
  const { code, file, install } = codeOf(slug, value)
  return (
    <article className="flex w-full min-w-0 flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title={name} lede={text}>
        {component && <p className="kol-doc-body"><Link to={component} className="text-emphasis underline underline-offset-4">Props and examples</Link></p>}
      </DocHeader>
      <Live src={viewHref(slug, value)} title={name} choices={choices} picked={picked} onPick={(key, v) => setPicks({ ...picks, [key]: v })} />
      <DocSection id="installation" title="Installation">
        <div className="[&>*]:m-0"><CodeBlock language="bash" code={install} /></div>
      </DocSection>
      <DocSection id="code" title="Code">
        <div className="[&>*]:m-0"><CodeBlock language="jsx" filename={file} code={codeAt(code, picked)} /></div>
      </DocSection>
    </article>
  )
}
