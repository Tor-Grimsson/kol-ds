import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { hrefOfName, slugOf } from '../catalog.js'
import FileTypes from '../pages/FileTypes.jsx'
import PreviewBar, { codeAt, pickedOf } from '../PreviewBar.jsx'
import useFullWidth from '../useFullWidth.js'
import BlockViewer from './BlockViewer.jsx'
import PreviewFrame from './PreviewFrame.jsx'
import { blockOf, codeOf, textOf, viewHref } from './blocks.js'

const FRAMES = [
  { label: 'Mobile', width: 390, height: 844, shown: 390 },
  { label: 'Tablet, upright', width: 820, height: 1180, shown: 586 },
]
const MORE = { media: FileTypes }

/** One screen at its own size, drawn smaller to fit the place it has. */
function Screen({ src, title, label, width, height, shown, onLoad }) {
  const box = useRef(null)
  const [scale, setScale] = useState(shown / width)
  useLayoutEffect(() => {
    const watch = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width))
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [width])
  return (
    <figure className="flex max-w-full flex-col gap-3" style={{ width: shown }}>
      <div className="overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08">
        <div ref={box} className="relative overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
          {src && <PreviewFrame title={`${title}, ${label}`} src={src} onLoad={onLoad} className="absolute! top-0 left-0 max-w-none origin-top-left" style={{ width, height, scale }} />}
        </div>
      </div>
      <figcaption className="kol-ui-body text-meta">{label}, {width} by {height}</figcaption>
    </figure>
  )
}

/** Every screen of a block at once, each in a mobile frame under its name. Each loads once the one before it has drawn. */
function Wall({ block, title }) {
  const [loaded, setLoaded] = useState(0)
  const next = (frame, i, tries = 0) => {
    if (tries < 100 && !frame.contentDocument?.querySelector('#root button')) return setTimeout(next, 100, frame, i, tries + 1)
    return setLoaded((n) => Math.max(n, i + 1))
  }
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] items-start gap-x-6 gap-y-10">
      {block.choices[0].options.map((o, i) => <Screen key={o.value} onLoad={(e) => next(e.currentTarget, i)} src={i <= loaded ? viewHref(block.slug, o.value) : undefined} title={title} label={o.label} width={390} height={844} shown={390} />)}
    </div>
  )
}

/** The live part of a page: what it can be switched between, then its viewer, or a mobile and a tablet frame side by side. */
function Live({ block, title, start }) {
  const { slug, frames, choices } = block
  const [picks, setPicks] = useState(start)
  const picked = pickedOf(choices, picks)
  const value = picked[choices[0]?.name]
  const src = viewHref(slug, value)
  const code = codeOf(slug, value)
  return (
    <div className="flex flex-col gap-4">
      <PreviewBar choices={choices} picked={picked} onPick={(key, v) => setPicks({ ...picks, [key]: v })}>
        {frames && <Button variant="ghost" iconRight="external-link" href={src} target="_blank" rel="noreferrer">Open alone</Button>}
      </PreviewBar>
      {choices[0]?.options.some((o) => o.text) && <p className="kol-doc-body">{textOf(slug, value)}</p>}
      {frames
        ? <div className="flex flex-wrap items-start gap-8">{FRAMES.map((f) => <Screen key={f.label} src={src} title={title} {...f} />)}</div>
        : <BlockViewer src={src} title={title} {...code} edit={(text) => codeAt(text, picked)} />}
    </div>
  )
}

const PropsLink = ({ to }) => to && <p className="kol-doc-body"><Link to={to} className="text-emphasis underline underline-offset-4">Props and examples</Link></p>

/** A block's or a product's page: its name and sentence, the live viewer, then the parts it is made with. */
export default function BlockPage({ name }) {
  const block = blockOf(slugOf(name))
  const [query] = useSearchParams()
  const { hash } = useLocation()
  useFullWidth()
  useEffect(() => {
    if (!hash) return undefined
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [hash])
  if (!block) return <div className="mx-auto w-full max-w-[640px]"><DocHeader title={name} /></div>
  const { slug, text, component, choices, made = [], also: second } = block
  const also = second && blockOf(second)
  const More = MORE[slug]
  const ownText = choices[0]?.options.some((o) => o.text)
  return (
    <article className="flex w-full min-w-0 flex-col gap-10">
      <DocHeader title={name} lede={ownText ? undefined : text}><PropsLink to={component} /></DocHeader>
      {block.wall ? <Wall block={block} title={name} /> : <Live key={query.get('variant')} block={block} title={name} start={{ variant: query.get('variant') ?? undefined }} />}
      {More && <More />}
      {also && (
        <DocSection id={also.slug} title={also.title}>
          <p className="kol-doc-body">{also.text}</p>
          <PropsLink to={also.component} />
          <Live block={also} title={also.title} start={{}} />
        </DocSection>
      )}
      {made.length > 0 && (
        <DocSection id="made-with" title="Made with">
          <ul className="m-0 flex flex-wrap gap-x-6 gap-y-3">
            {made.map((part) => {
              const [words, page] = [].concat(part)
              return <li key={words}><Link to={hrefOfName(page ?? words)} className="kol-doc-body text-emphasis underline underline-offset-4">{words}</Link></li>
            })}
          </ul>
        </DocSection>
      )}
    </article>
  )
}
