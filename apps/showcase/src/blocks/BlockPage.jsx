import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CodeBlock, ToggleGroup } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { ShellTocCollapsedContext } from '@kolkrabbi/kol-shell'
import { blockOf } from './blocks.js'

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

/** The block live in a frame of its own, so its layout answers to the width the switch gives it. */
function Preview({ slug, title }) {
  const frame = useRef(null)
  const [width, setWidth] = useState('desktop')
  useThemeInto(frame)
  const w = WIDTHS.find((x) => x.value === width).width
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-end">
        <ToggleGroup size="md" value={width} onChange={setWidth} options={WIDTHS.map(({ value, icon, ariaLabel }) => ({ value, icon, ariaLabel }))} ariaLabel="Preview width" />
      </div>
      <div className="flex justify-center overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 bg-[var(--kol-ui-canvas)]">
        <iframe ref={frame} title={`${title} preview`} src={`/view/${slug}`} data-width={width} className="block h-[640px] max-w-full border-0 bg-[var(--kol-surface-primary)]" style={{ width: w }} />
      </div>
    </div>
  )
}

/** A block's page: its name and sentence, the live preview with its width switch, the install line and the code. */
export default function BlockPage({ name }) {
  const block = blockOf(name)
  const setToc = useContext(ShellTocCollapsedContext)
  useLayoutEffect(() => {
    setToc?.(true)
    return () => setToc?.(false)
  }, [setToc])
  if (!block) return <div className="mx-auto w-full max-w-[640px]"><DocHeader title={name} /></div>
  return (
    <article className="flex w-full min-w-0 flex-col gap-10 [&_.kol-codeblock:not(.kol-codeblock--bare)]:rounded-[var(--kol-radius-12)]">
      <DocHeader title={name} lede={block.text} />
      <Preview slug={block.slug} title={name} />
      <DocSection id="installation" title="Installation">
        <div className="[&>*]:m-0"><CodeBlock language="bash" code={block.install} /></div>
      </DocSection>
      <DocSection id="code" title="Code">
        <div className="[&>*]:m-0"><CodeBlock language="jsx" filename={`${block.slug}.jsx`} code={block.code} /></div>
      </DocSection>
    </article>
  )
}
